/** Lightweight CSS-only ambient background — no canvas, no extra JS. */
const AmbientOrbs = ({ variant = "light" }: { variant?: "light" | "dark" }) => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
    <div
      className={
        variant === "dark"
          ? "orb orb-a bg-primary-glow/25"
          : "orb orb-a bg-primary/15"
      }
    />
    <div
      className={
        variant === "dark"
          ? "orb orb-b bg-accent/20"
          : "orb orb-b bg-accent/25"
      }
    />
    <div
      className={
        variant === "dark"
          ? "orb orb-c bg-primary/30"
          : "orb orb-c bg-primary-glow/20"
      }
    />
  </div>
);

export default AmbientOrbs;
