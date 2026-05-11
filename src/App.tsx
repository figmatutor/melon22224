import { Link, Route, Routes } from "react-router-dom";
import { Page } from "./pages/Page";

function Index() {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: "var(--spacing-md)",
        padding: "var(--spacing-2xl)",
        fontFamily: "var(--font-family-sans)",
        color: "var(--text-primary-black)",
      }}
    >
      <h1
        style={{
          margin: 0,
          fontSize: "var(--font-size-17)",
          lineHeight: "28px",
          fontWeight: "var(--font-weight-bold)",
        }}
      >
        Melon — Routes
      </h1>
      <Link
        to="/page"
        style={{
          color: "var(--text-accent)",
          fontSize: "var(--font-size-15)",
          fontWeight: "var(--font-weight-semibold)",
        }}
      >
        Open /page (Showcase)
      </Link>
    </div>
  );
}

export function App() {
  return (
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/page" element={<Page />} />
    </Routes>
  );
}
