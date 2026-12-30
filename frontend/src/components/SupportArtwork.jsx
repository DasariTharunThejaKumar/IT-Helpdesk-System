export default function SupportArtwork() {
  return (
    <svg
      className="support-artwork"
      viewBox="0 0 480 320"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hub" x1="150" y1="70" x2="330" y2="260">
          <stop stopColor="#8B5CF6" />
          <stop offset=".55" stopColor="#2563EB" />
          <stop offset="1" stopColor="#06B6D4" />
        </linearGradient>

        <linearGradient id="glass" x2="1" y2="1">
          <stop stopColor="#334D80" />
          <stop offset="1" stopColor="#122340" />
        </linearGradient>

        <radialGradient id="glow">
          <stop stopColor="#38BDF8" stopOpacity=".4" />
          <stop offset="1" stopColor="#38BDF8" stopOpacity="0" />
        </radialGradient>

        <filter id="shadow" x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow
            dx="0"
            dy="12"
            stdDeviation="12"
            floodColor="#020617"
            floodOpacity=".45"
          />
        </filter>
      </defs>

      <ellipse cx="240" cy="170" rx="220" ry="145" fill="url(#glow)" />

      <g stroke="#7DD3FC" strokeOpacity=".3">
        <ellipse
          cx="240"
          cy="165"
          rx="190"
          ry="78"
          transform="rotate(-18 240 165)"
        />
        <ellipse
          cx="240"
          cy="165"
          rx="155"
          ry="108"
          transform="rotate(25 240 165)"
          strokeDasharray="5 8"
        />
      </g>

      <g filter="url(#shadow)">
        <rect
          x="151"
          y="77"
          width="178"
          height="178"
          rx="44"
          fill="url(#hub)"
          stroke="#BAE6FD"
          strokeOpacity=".6"
        />
        <rect
          x="164"
          y="90"
          width="152"
          height="152"
          rx="34"
          fill="#122343"
          fillOpacity=".35"
        />
        <g
          stroke="white"
          strokeWidth="9"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M198 172v-18a42 42 0 0 1 84 0v18" />
          <rect x="190" y="157" width="19" height="35" rx="9" />
          <rect x="271" y="157" width="19" height="35" rx="9" />
          <path d="M280 192c-3 15-17 20-34 20" />
        </g>
      </g>

      <g filter="url(#shadow)" transform="rotate(-9 85 92)">
        <rect
          x="23"
          y="52"
          width="124"
          height="77"
          rx="17"
          fill="url(#glass)"
          stroke="#94A3B8"
          strokeOpacity=".6"
        />
        <circle cx="46" cy="76" r="7" fill="#34D399" />
        <path
          d="M62 76h61M40 96h83M40 108h54"
          stroke="#CBD5E1"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      <g filter="url(#shadow)" transform="rotate(9 392 226)">
        <rect
          x="328"
          y="187"
          width="130"
          height="78"
          rx="17"
          fill="url(#glass)"
          stroke="#7DD3FC"
          strokeOpacity=".6"
        />
        <circle cx="353" cy="211" r="10" fill="#22D3EE" />
        <path
          d="m348 211 4 4 6-8"
          stroke="#083344"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M372 211h63M345 235h90M345 247h54"
          stroke="#CBD5E1"
          strokeWidth="5"
          strokeLinecap="round"
        />
      </g>

      <circle cx="388" cy="75" r="5" fill="#67E8F9" />
      <circle cx="100" cy="239" r="4" fill="#A78BFA" />
      <path
        d="M403 111v14m-7-7h14"
        stroke="#A5F3FC"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
