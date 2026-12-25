const INK = '#141414';
const PAPER = '#F7F3E8';
const BLUE = '#2B4BE0';
const CORAL = '#FB5A3C';
const SUN = '#F6B73C';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

// Each label points at a part of the rocket: y position, where the line starts, and which side it runs to.
const labels: [number, number, string, 'left' | 'right'][] = [
  [150, 340, 'Brand', 'right'],
  [322, 240, 'Website', 'left'],
  [424, 362, 'SEO', 'right'],
  [556, 176, 'Social', 'left'],
  [690, 322, 'Ads', 'right'],
];

export default function LineRocket() {
  return (
    <svg
      viewBox="0 24 600 748"
      role="img"
      aria-label="Line drawing of a rocket. Each part is one service: brand is the nose, website the cabin, SEO the fuel tank, social the fins, ads the engine."
      fill="none"
      stroke={INK}
      strokeWidth="2"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <g stroke={CORAL} strokeWidth="2.5">
        {range(9).map(i => <ellipse key={i} cx="300" cy={640 + i * 13} rx={42 - i * 4.6} ry="26" />)}
      </g>
      <path d="M300 40C252 96 228 160 224 232H376C372 160 348 96 300 40Z" fill={CORAL} />
      <path d="M300 40C282 96 274 160 272 232M300 40C318 96 326 160 328 232" strokeWidth="1.3" />
      <path d="M224 232H376V420H224Z" fill={PAPER} />
      <path d="M224 248H376M224 404H376" strokeWidth="1.3" />
      <circle cx="300" cy="322" r="50" fill={BLUE} />
      <circle cx="300" cy="322" r="60" />
      <path d="M268 342A38 38 0 0 1 282 290" stroke={PAPER} strokeWidth="4" />
      <path d="M224 420H376V540H224Z" fill={PAPER} />
      <g strokeWidth="1.3">
        {range(17).map(i => <path key={i} d={`M${236 + i * 8} 432V528`} />)}
      </g>
      <path d="M224 440C180 480 158 540 156 616L224 566Z" fill={SUN} />
      <path d="M376 440C420 480 442 540 444 616L376 566Z" fill={SUN} />
      <path d="M206 470C184 508 174 546 172 590M394 470C416 508 426 546 428 590" strokeWidth="1.3" />
      <path d="M224 540H376L362 560H238Z" fill={INK} />
      <path d="M258 560H342L356 616H244Z" fill={PAPER} />
      <g strokeWidth="1.3">
        {range(10).map(i => <path key={i} d={`M${262 + i * 8.4} 562L${252 + i * 10.6} 614`} />)}
      </g>
      {labels.map(([y, x, text, side]) => {
        const end = side === 'right' ? 580 : 20;
        return (
          <g key={text}>
            <path d={`M${x} ${y}H${end}`} stroke={BLUE} />
            <circle cx={x} cy={y} r="5" fill={BLUE} stroke="none" />
            <text x={end} y={y - 13} textAnchor={side === 'right' ? 'end' : 'start'} fontSize="31" fontWeight="800" fill={INK} stroke="none">
              {text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
