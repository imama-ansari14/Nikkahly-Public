
export default function Eyebrow({ children, light = false }) {
  return (
    <span className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <i />
      {children}
      <i />
    </span>
  );
}
