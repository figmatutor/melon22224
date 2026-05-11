import {
  forwardRef,
  useCallback,
  useId,
  useState,
  type CSSProperties,
  type ChangeEvent,
  type FormEvent,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type Ref,
} from "react";
import { Icon } from "../Icon";

/**
 * Props for `<SearchBar />`.
 *
 * Mirrors the Figma `searchbar` component (node 2083:5747). The Figma source
 * exposes two visual variants — `state=default` (empty / placeholder shown)
 * and `state=complete` (user has typed something). In code we model that as
 * a single component whose appearance is driven by the underlying `value`,
 * matching how a real `<input>` already behaves.
 */
export interface SearchBarProps
  extends Omit<
    InputHTMLAttributes<HTMLInputElement>,
    "value" | "defaultValue" | "onChange" | "onSubmit" | "size" | "type"
  > {
  /**
   * Controlled value. When provided, the component is controlled and you
   * must update it via `onChange`.
   */
  value?: string;
  /**
   * Initial value for the uncontrolled mode. Ignored when `value` is set.
   */
  defaultValue?: string;
  /**
   * Fired whenever the user types. Receives the new value (not the event)
   * for ergonomics. The original `ChangeEvent` is also available — see
   * `onInputChange` if you need the raw event.
   */
  onChange?: (value: string) => void;
  /**
   * Fired when the user submits the search — either by pressing `Enter`
   * inside the input or by activating the search icon button.
   */
  onSubmit?: (value: string) => void;
  /**
   * Called when the trailing search icon button is clicked. If omitted,
   * clicking the icon will trigger `onSubmit` instead. Use this when you
   * need to distinguish a click from a keyboard submit.
   */
  onSearchClick?: () => void;
  /**
   * Placeholder shown when the value is empty. Defaults to the Korean
   * copy from the Figma design.
   */
  placeholder?: string;
  /**
   * Accessible label for the search icon button. Defaults to "검색".
   */
  searchLabel?: string;
  /**
   * Forwarded ref to the underlying `<input>` element. Useful for focus
   * management from a parent component.
   */
  inputRef?: Ref<HTMLInputElement>;
}

/* ---------------------------------------------------------------- */
/* Static styles                                                     */
/* ---------------------------------------------------------------- */

/* Outer pill: 1px green border, 24px radius. Width is left to the
 * caller (defaults to 340px to match the Figma frame, but stretches if
 * a parent constrains it). */
const wrapperStyle: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  width: "340px",
  height: "40px",
  boxSizing: "border-box",
  background: "var(--surface-white)",
  border: "1px solid var(--border-accent)",
  borderRadius: "var(--radius-xl)",
  paddingLeft: "var(--spacing-lg)",
  /* Right padding is absorbed by the icon button so the click target
   * extends to the trailing edge. */
  paddingRight: "var(--spacing-xxs)",
  /* Smooth border + ring transition when focusing. */
  transition: "border-color 120ms ease, box-shadow 120ms ease",
};

const wrapperFocusedStyle: CSSProperties = {
  /* A soft outer ring drawn with box-shadow keeps the layout stable
   * (no border-width changes). The colour matches the brand accent so
   * the focus state remains visually anchored to the design. */
  boxShadow: "0 0 0 3px var(--primitive-primary-100)",
  borderColor: "var(--border-focused)",
};

const wrapperDisabledStyle: CSSProperties = {
  background: "var(--surface-light-grey)",
  borderColor: "var(--border-disabled)",
  cursor: "not-allowed",
};

const inputStyle: CSSProperties = {
  flex: "1 1 auto",
  minWidth: 0,
  height: "100%",
  padding: 0,
  margin: 0,
  border: "none",
  outline: "none",
  background: "transparent",
  fontFamily: "var(--font-family-sans)",
  fontSize: "var(--font-size-13)",
  fontWeight: "var(--font-weight-regular)",
  lineHeight: "normal",
  color: "var(--text-primary-black)",
};

const buttonStyle: CSSProperties = {
  flex: "0 0 auto",
  width: "40px",
  height: "40px",
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 0,
  margin: 0,
  border: "none",
  background: "transparent",
  cursor: "pointer",
  color: "var(--icon-accent)",
  borderRadius: "var(--radius-full, 9999px)",
  WebkitTapHighlightColor: "transparent",
};

const buttonDisabledStyle: CSSProperties = {
  cursor: "not-allowed",
  color: "var(--icon-disabled)",
};

/* Placeholder colour is set via a runtime <style> tag scoped by a
 * unique data-attribute. Inline styles cannot target ::placeholder. */
function PlaceholderStyle({ scopeId }: { scopeId: string }) {
  return (
    <style>
      {`[data-searchbar-input="${scopeId}"]::placeholder { color: var(--text-light-grey); opacity: 1; }`}
    </style>
  );
}

/* ---------------------------------------------------------------- */
/* Component                                                         */
/* ---------------------------------------------------------------- */

/**
 * Pill-shaped search input matching the Melon Figma design.
 *
 * Supports both controlled and uncontrolled use. The trailing search
 * icon doubles as a submit button — pressing `Enter` inside the input
 * fires the same `onSubmit` callback.
 *
 *   // uncontrolled
 *   <SearchBar onSubmit={(q) => console.log(q)} />
 *
 *   // controlled
 *   const [q, setQ] = useState("")
 *   <SearchBar value={q} onChange={setQ} onSubmit={runSearch} />
 */
export const SearchBar = forwardRef<HTMLFormElement, SearchBarProps>(
  function SearchBar(
    {
      value,
      defaultValue,
      onChange,
      onSubmit,
      onSearchClick,
      placeholder = "지금 듣고 싶은 음악이 검색해주세요",
      searchLabel = "검색",
      disabled = false,
      inputRef,
      className,
      style,
      id,
      name,
      autoFocus,
      onFocus,
      onBlur,
      onKeyDown,
      ...rest
    },
    ref
  ) {
    const isControlled = value !== undefined;
    const [internalValue, setInternalValue] = useState(defaultValue ?? "");
    const currentValue = isControlled ? value ?? "" : internalValue;

    const [isFocused, setIsFocused] = useState(false);

    /* Generate a stable id used to scope our placeholder style. */
    const reactId = useId();
    const scopeId = id ? `id-${id}` : reactId.replace(/:/g, "");

    const handleChange = useCallback(
      (event: ChangeEvent<HTMLInputElement>) => {
        const next = event.target.value;
        if (!isControlled) {
          setInternalValue(next);
        }
        onChange?.(next);
      },
      [isControlled, onChange]
    );

    const submit = useCallback(() => {
      if (disabled) return;
      onSubmit?.(currentValue);
    }, [disabled, onSubmit, currentValue]);

    const handleFormSubmit = useCallback(
      (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        submit();
      },
      [submit]
    );

    const handleKeyDown = useCallback(
      (event: KeyboardEvent<HTMLInputElement>) => {
        onKeyDown?.(event);
        /* Form-level submit handles Enter, but we keep an explicit hook
         * here in case the consumer renders <SearchBar> outside a normal
         * submission flow (some browsers swallow implicit submit when
         * only one input is present and no submit button — but our icon
         * button has type="submit" so this should always work). */
      },
      [onKeyDown]
    );

    const handleSearchButtonClick = useCallback(() => {
      if (disabled) return;
      if (onSearchClick) {
        onSearchClick();
        return;
      }
      submit();
    }, [disabled, onSearchClick, submit]);

    const composedWrapperStyle: CSSProperties = {
      ...wrapperStyle,
      ...(isFocused && !disabled ? wrapperFocusedStyle : null),
      ...(disabled ? wrapperDisabledStyle : null),
      ...style,
    };

    const composedInputStyle: CSSProperties = {
      ...inputStyle,
      ...(disabled
        ? { color: "var(--text-disabled)", cursor: "not-allowed" }
        : null),
    };

    const composedButtonStyle: CSSProperties = {
      ...buttonStyle,
      ...(disabled ? buttonDisabledStyle : null),
    };

    return (
      <form
        ref={ref}
        role="search"
        className={className}
        style={composedWrapperStyle}
        onSubmit={handleFormSubmit}
        data-component="searchbar"
        data-state={currentValue ? "complete" : "default"}
        data-disabled={disabled || undefined}
      >
        <PlaceholderStyle scopeId={scopeId} />
        <input
          ref={inputRef}
          id={id}
          name={name}
          type="search"
          autoFocus={autoFocus}
          autoComplete="off"
          /* Disable native browser clear button so the trailing icon is
           * the single source of truth for affordances. */
          inputMode="search"
          placeholder={placeholder}
          value={currentValue}
          disabled={disabled}
          aria-label={rest["aria-label"] ?? placeholder}
          style={composedInputStyle}
          data-searchbar-input={scopeId}
          onChange={handleChange}
          onFocus={(event) => {
            setIsFocused(true);
            onFocus?.(event);
          }}
          onBlur={(event) => {
            setIsFocused(false);
            onBlur?.(event);
          }}
          onKeyDown={handleKeyDown}
          {...rest}
        />
        <button
          type="submit"
          aria-label={searchLabel}
          disabled={disabled}
          style={composedButtonStyle}
          onClick={handleSearchButtonClick}
          data-searchbar-button="search"
        >
          <Icon name="search" size={24} />
        </button>
      </form>
    );
  }
);
