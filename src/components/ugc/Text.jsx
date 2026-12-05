/* Renders text and highlights any "[ADD: ...]" placeholders,
   so unfinished copy is easy to spot on the page. */
const RE = /(\[ADD:[^\]]*\])/g;
const IS_PH = /^\[ADD:[^\]]*\]$/;

export default function Text({ children }) {
  if (typeof children !== 'string' || !children.includes('[ADD')) return children ?? null;
  return children.split(RE).map((part, i) =>
    IS_PH.test(part) ? (
      <mark className="ph" key={i}>{part}</mark>
    ) : (
      part
    ),
  );
}
