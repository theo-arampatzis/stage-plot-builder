type MicSymbolProps = {
  x: number;
  y: number;
};

export default function MicSymbol({ x, y }: MicSymbolProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-5} y={-14} width={10} height={18} rx={5} fill="#334155" />
      <line x1={0} y1={4} x2={0} y2={12} stroke="#334155" strokeWidth={2} />
    </g>
  );
}
