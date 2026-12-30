import { useId } from "react";
import { RoundShade, Shade } from "./Shade";

type TablaDrumProps = { id: string; x: number; r: number; belly: number; base: number; height: number; shell: string; spot: number; pegs?: boolean };

function TablaDrum({ id, x, r, belly, base, height, shell, spot, pegs }: TablaDrumProps) {
  const body = `M${-r} 0C${-belly} ${height * 0.35} ${-belly} ${height * 0.75} ${-base} ${height}Q0 ${height + 5} ${base} ${height}C${belly} ${height * 0.75} ${belly} ${height * 0.35} ${r} 0Z`;
  const ring = base + 3.4;

  return (
    <g transform={`translate(${x} -12)`}>
      <ellipse cx={1.6} cy={height + 4} rx={ring + 1} ry={7.4} fill="#0b1220" opacity={0.3} />
      <ellipse cy={height + 1} rx={ring} ry={8.6} fill={`url(#${id}cloth)`} stroke="#0b3a1e" strokeWidth={0.4} />
      {Array.from({ length: 11 }, (_, i) => {
        const angle = ((i * 18) * Math.PI) / 180;
        const [cos, sin] = [Math.cos(angle), Math.sin(angle)];
        return <path key={i} d={`M${cos * (ring - 3.4)} ${height + 1 + sin * 4}Q${cos * ring} ${height + sin * 5} ${cos * ring} ${height + 1 + sin * 8.5}`} fill="none" stroke="#e2b04a" strokeWidth={0.9} />;
      })}
      <path d={`M${-ring + 0.3} ${height + 2}A${ring} 8.6 0 0 0 ${ring - 0.3} ${height + 2}`} fill="none" stroke="#b06a94" strokeWidth={0.9} strokeDasharray="0.8 0.5" />
      <path d={body} fill={shell} stroke="#1d1a18" strokeWidth={0.4} />
      {[-0.96, -0.72, -0.42, -0.12, 0.2, 0.5, 0.78, 0.98].map((part) => {
        const top = Math.sqrt(1 - part * part) * r;
        const line = `M${part * r} ${top}Q${part * (belly * 1.02)} ${(top + height + 3) / 2} ${part * base} ${height + 3 - part * part * 2}`;
        return (
          <g key={part} fill="none" strokeLinecap="round">
            <path d={line} stroke="#5d5040" strokeWidth={1.5} />
            <path d={line} stroke="#e3d6ba" strokeWidth={0.95} />
          </g>
        );
      })}
      {pegs && [-0.74, -0.08, 0.62].map((part) => (
        <g key={part} transform={`translate(${part * belly} ${height * 0.74 - Math.abs(part) * 2}) rotate(${part * -24})`}>
          <rect x={-3} y={-1.6} width={6} height={3.2} rx={0.6} fill="#a5754a" stroke="#2b1a0f" strokeWidth={0.35} />
          <path d="M-2.4 -1.6V1.6M2.4 -1.6V1.6" stroke="#1d120b" strokeWidth={0.9} />
        </g>
      ))}
      <circle r={r + 1.1} fill="#6e5f4b" />
      <circle r={r + 0.5} fill="none" stroke="#d6c8a9" strokeWidth={1.5} strokeDasharray="1.5 0.9" />
      <circle r={r - 0.4} fill={`url(#${id}skin)`} stroke="#8f7f5f" strokeWidth={0.35} />
      <circle r={r - 2.6} fill="none" stroke="#b9a883" strokeWidth={0.4} />
      <circle r={spot} fill="#1a1a1d" />
      {[0.78, 0.55, 0.32].map((size) => <circle key={size} r={spot * size} fill="none" stroke="#4b4b52" strokeWidth={0.25} />)}
    </g>
  );
}

/** Tabla on two cushions. The player sits at the top. */
export default function TablaArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <Shade id={`${id}metal`} colors={["#5b6470", "#f8fafc", "#6b6f78", "#2f3138", "#c9a58a", "#f1f4f7", "#4b5059"]} />
        <Shade id={`${id}wood`} colors={["#2e1f17", "#7a5a46", "#8d6c55", "#54392b", "#241711"]} />
        <Shade id={`${id}cloth`} colors={["#0c5a2c", "#1f9a50", "#137a3c", "#0a4a24"]} />
        <RoundShade id={`${id}skin`} colors={["#fdf7e6", "#efe4c8", "#cdbb94"]} />
      </defs>
      <TablaDrum id={id} x={-16} r={14.5} belly={19} base={10} height={26} shell={`url(#${id}metal)`} spot={5} />
      <TablaDrum id={id} x={19} r={10} belly={13.6} base={10} height={28} shell={`url(#${id}wood)`} spot={4.2} pegs />
    </g>
  );
}
