export default function FlipText({ text }) {
  return (
    <span className="mg-flip" aria-hidden="true">
      {Array.from(text).map((ch, i) => (
        <span key={i} style={ch === " " ? { "--i": i, width: "0.28em" } : { "--i": i }}>
          {ch === " " ? "" : ch}
        </span>
      ))}
    </span>
  );
}
