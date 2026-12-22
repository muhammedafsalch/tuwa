export default function Reveal({ children, width = "100%", fullHeight = false }) {
  return (
    <div style={{ position: "relative", width, height: fullHeight ? "100%" : "auto" }}>
      {children}
    </div>
  );
}
