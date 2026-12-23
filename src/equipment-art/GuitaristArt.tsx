import { useId } from "react";

/** Guitarist from above, facing the audience at the bottom. The guitar is tilted up to stay readable. */
export default function GuitaristArt() {
  const id = useId();

  return (
    <g>
      <defs>
        <radialGradient id={`${id}shirt`} cx="45%" cy="30%" r="75%">
          <stop offset="0" stopColor="#5d7fa8" />
          <stop offset="0.6" stopColor="#38587f" />
          <stop offset="1" stopColor="#1f3552" />
        </radialGradient>
        <linearGradient id={`${id}skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#dba37c" />
          <stop offset="1" stopColor="#b0714c" />
        </linearGradient>
        <radialGradient id={`${id}hair`} cx="42%" cy="35%" r="70%">
          <stop offset="0" stopColor="#6b4630" />
          <stop offset="0.6" stopColor="#3f271a" />
          <stop offset="1" stopColor="#21130c" />
        </radialGradient>
        <radialGradient id={`${id}burst`} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor="#f0b44c" />
          <stop offset="0.5" stopColor="#c9641f" />
          <stop offset="1" stopColor="#45130a" />
        </radialGradient>
        <linearGradient id={`${id}neck`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b4326" />
          <stop offset="1" stopColor="#3a2112" />
        </linearGradient>
      </defs>

      <ellipse cx={2} cy={5} rx={30} ry={20} fill="#0b1220" opacity={0.2} />
      {[-1, 1].map((side) => (
        <g key={side} transform={`translate(${side * 10} 25) rotate(${side * -8})`}>
          <path d="M-5-14H5V0H-5Z" fill="#27303f" />
          <path d="M-4.8-3Q-5.6 11 0 11T4.8-3Z" fill="#1c1f24" />
          <path d="M-4.4 5Q-3 10.4 0 10.4T4.4 5Q0 7.6-4.4 5Z" fill="#f3f4f6" />
          <path d="M-2-1H2M-2 1.4H2" stroke="#f3f4f6" strokeWidth={0.7} />
        </g>
      ))}

      <path
        d="M-27 0C-28-9-17-13-8-13H8C17-13 28-9 27 0C26 9 14 14 0 14S-26 9-27 0Z"
        fill={`url(#${id}shirt)`}
      />
      <path d="M-19-9Q-15-2-17 7M19-9Q15-2 17 7" fill="none" stroke="#1b2f4a" strokeWidth={0.8} opacity={0.6} />
      <path d="M14-12.4C8-3-2 8-12 13" fill="none" stroke="#14161a" strokeWidth={4} />
      <path d="M14-12.4C8-3-2 8-12 13" fill="none" stroke="#4b515b" strokeWidth={0.4} strokeDasharray="1.2 1" />

      <g transform="translate(-9 18) rotate(-9)">
        <path
          d="M-17-4C-18-11-9-12-5-8.5C-1-6 3-8 7-11C10-13 13-10 10-7C8-5 8-3 9 0C8 3 8 4 10 6C12 9 8 11 5 9C1 6-1 7-5 9C-11 12-18 9-17 2Q-15.6-1-17-4Z"
          transform="translate(1 2)"
          fill="#0b1220"
          opacity={0.3}
        />
        <path
          d="M-17-4C-18-11-9-12-5-8.5C-1-6 3-8 7-11C10-13 13-10 10-7C8-5 8-3 9 0C8 3 8 4 10 6C12 9 8 11 5 9C1 6-1 7-5 9C-11 12-18 9-17 2Q-15.6-1-17-4Z"
          fill={`url(#${id}burst)`}
          stroke="#2a0c06"
          strokeWidth={0.5}
        />
        <path d="M-9 3C-6 1 4 2 8 3C7 5 8 6 7 7C3 5-1 4-5 7C-8 8-11 6-9 3Z" fill="#f5f0e2" />
        <rect x={7} y={-2} width={43} height={4} fill={`url(#${id}neck)`} />
        {[11, 15, 19, 22.6, 26, 29.2, 32.2, 35, 37.8, 40.4, 43, 45.6].map((x) => (
          <line key={x} x1={x} x2={x} y1={-2} y2={2} stroke="#d5dae1" strokeWidth={0.35} />
        ))}
        <path d="M50-2.2C53-4.6 60-4.4 61-2C61.4 0 57 2.6 50 2.2Z" fill="#dcae6d" stroke="#7c5426" strokeWidth={0.4} />
        {[52.5, 54.6, 56.7, 58.8].map((x) => (
          <circle key={x} cx={x} cy={-4.6} r={0.8} fill="#e5e7eb" stroke="#6b7280" strokeWidth={0.25} />
        ))}
        {[-4, 0.5, 5].map((x) => (
          <rect key={x} x={x} y={-2.6} width={1.9} height={5.2} rx={0.8} fill="#fdfbf4" stroke="#9ca3af" strokeWidth={0.25} />
        ))}
        <rect x={-10} y={-2.6} width={2.8} height={5.2} rx={0.6} fill="#cfd5dd" stroke="#6b7280" strokeWidth={0.3} />
        {[-1.4, -0.7, 0, 0.7, 1.4].map((y) => (
          <line key={y} x1={-9} x2={52} y1={y} y2={y} stroke="#eef1f5" strokeWidth={0.18} />
        ))}
        <circle cx={-3} cy={5} r={0.9} fill="#fffdf6" stroke="#9ca3af" strokeWidth={0.2} />
      </g>

      <path d="M-24 1C-30 9-28 17-20 19L-11 18" fill="none" stroke="#8f5638" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-24 1C-30 9-28 17-20 19L-11 18" fill="none" stroke={`url(#${id}skin)`} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
      <path
        d="M-15 14.6C-11 13.4-6 13.6-3.6 15.4C-1.6 16.8-1.8 18.4-3.4 18.6C-2.6 19.8-3.4 21-4.8 20.9C-4.8 22.2-6.4 22.8-7.6 22.2C-9.6 23-12.6 22.4-15 21.4Z"
        fill="#c98a63"
      />
      <path
        d="M-12 14C-8 13.5-5 14.2-3.6 15.4C-1.6 16.8-1.8 18.4-3.4 18.6C-2.6 19.8-3.4 21-4.8 20.9C-4.8 22.2-6.4 22.8-7.6 22.2C-9 22.7-10.6 22.6-12 22.2M-3.4 18.6Q-5.6 18.7-7.4 17.7M-4.8 20.9Q-6.8 20.8-8.4 19.7"
        fill="none"
        stroke="#8f5638"
        strokeWidth={0.45}
        strokeLinecap="round"
      />
      <path d="M24 1C31 5 33 9 30 13" fill="none" stroke="#8f5638" strokeWidth={7.6} strokeLinecap="round" />
      <path d="M24 1C31 5 33 9 30 13" fill="none" stroke="#c98a63" strokeWidth={6.6} strokeLinecap="round" />
      {[26.4, 28.7, 31, 33.2].map((x, index) => (
        <rect key={x} x={x} y={10.6 - index * 0.3} width={2} height={5.4} rx={1} fill="#d49a73" stroke="#8f5638" strokeWidth={0.3} />
      ))}
      <path d="M-28 1C-28-7-21-10-17-8C-15-3-17 5-21 8C-25 8-28 5-28 1Z" fill="#41648d" stroke="#1f3552" strokeWidth={0.5} />
      <path d="M28 1C28-7 21-10 17-8C15-3 17 5 21 8C25 8 28 5 28 1Z" fill="#41648d" stroke="#1f3552" strokeWidth={0.5} />

      <ellipse cx={1} cy={1.5} rx={11} ry={12} fill="#0b1220" opacity={0.3} />
      <ellipse cx={-9.6} cy={1} rx={1.8} ry={2.8} fill="#c98a63" />
      <ellipse cx={9.6} cy={1} rx={1.8} ry={2.8} fill="#c98a63" />
      <path d="M-8 3Q-7 11 0 12Q7 11 8 3Z" fill="#d49a73" />
      <path d="M-1.6 10.6Q0 14.6 1.6 10.6Z" fill="#c98a63" />
      <path
        d="M-10 1C-11-8-5-13 0-13S11-8 10 1C9 5 7 7 5 6.4C3 9 1 7.6 0 8.6C-2 7.4-3 9-5 6.6C-7 7.4-9 5-10 1Z"
        fill={`url(#${id}hair)`}
      />
      <g fill="none" stroke="#8a5f43" strokeWidth={0.5} strokeLinecap="round" opacity={0.75}>
        <path d="M0-5C-4-8-7-5-8 0M0-5C-3-5-5-1-5 4M0-5C-1-2-1 2-1 6M0-5C4-8 7-5 8 0M0-5C3-4 5 0 4.6 4M0-5C1.6-2 2 2 1.8 5M0-5C-2-9-4-9-6-8M0-5C2-9 4-9 6-8" />
      </g>
    </g>
  );
}
