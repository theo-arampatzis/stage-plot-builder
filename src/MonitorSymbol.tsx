type MonitorSymbolProps = {
  x: number;
  y: number;
};

export default function MonitorSymbol({ x, y }: MonitorSymbolProps) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <polygon points="-18,-8 18,-8 23,8 -23,8" fill="#334155" />
    </g>
  );
}
