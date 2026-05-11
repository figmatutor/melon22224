import { Logo } from "./Logo";
import figma from "@figma/code-connect";

/**
 * Code Connect mapping for the Melon Logo component.
 *
 * The Figma source currently has no variant properties, so `size` lives only
 * in code. We surface the default (md) snippet to designers. If Figma later
 * adds a Size variant, replicate this block per-variant with a
 * `variant: { Size: "..." }` discriminator.
 */
figma.connect(
  Logo,
  "https://www.figma.com/design/wI6pBhRdGbjZSzCaBXlQO1/-%EC%99%84%EC%84%B1%EC%98%88%EC%8B%9C%EC%9A%A9-%ED%8C%8C%EC%9D%BC--%E1%84%86%E1%85%A6%E1%86%AF%E1%84%85%E1%85%A9%E1%86%AB-%E1%84%83%E1%85%B5%E1%84%8C%E1%85%A1%E1%84%8B%E1%85%B5%E1%86%AB%E1%84%89%E1%85%B5%E1%84%89%E1%85%B3%E1%84%90%E1%85%A6%E1%86%B7?node-id=31-38488",
  {
    props: {},
    example: () => <Logo size="md" />,
  }
);
