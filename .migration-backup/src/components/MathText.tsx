import { InlineMath, BlockMath } from "react-katex";

// Renders text containing $...$ inline math and $$...$$ block math
export function MathText({ text }: { text: string }) {
  if (!text) return null;
  // Split by $$...$$ first then $...$
  const blockParts = text.split(/(\$\$[^$]+\$\$)/g);
  return (
    <>
      {blockParts.map((bp, bi) => {
        if (bp.startsWith("$$") && bp.endsWith("$$")) {
          try {
            return <BlockMath key={bi} math={bp.slice(2, -2)} />;
          } catch {
            return <span key={bi}>{bp}</span>;
          }
        }
        const inlineParts = bp.split(/(\$[^$]+\$)/g);
        return (
          <span key={bi}>
            {inlineParts.map((p, i) => {
              if (p.startsWith("$") && p.endsWith("$") && p.length > 1) {
                try {
                  return <InlineMath key={i} math={p.slice(1, -1)} />;
                } catch {
                  return <span key={i}>{p}</span>;
                }
              }
              return <span key={i}>{p}</span>;
            })}
          </span>
        );
      })}
    </>
  );
}
