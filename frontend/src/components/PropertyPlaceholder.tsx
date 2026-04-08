export function PropertyPlaceholder() {
  return (
    <svg
      viewBox="0 0 400 240"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: "100%", display: "block" }}
      aria-hidden="true"
    >
      {/* Sky */}
      <rect width="400" height="240" fill="#e6f2f0" />

      {/* Ground */}
      <rect
        x="0"
        y="185"
        width="400"
        height="55"
        fill="#b7dfd8"
        opacity="0.35"
      />

      {/* House body */}
      <rect x="135" y="115" width="130" height="70" fill="#015a51" rx="2" />

      {/* Roof */}
      <polygon points="115,115 200,60 285,115" fill="#027468" />

      {/* Door */}
      <rect x="180" y="140" width="32" height="45" fill="#002b26" rx="2" />
      <circle cx="206" cy="165" r="2" fill="#93cac1" />

      {/* Left window */}
      <rect x="148" y="130" width="24" height="20" fill="#b7dfd8" rx="1" />
      <line
        x1="160"
        y1="130"
        x2="160"
        y2="150"
        stroke="#015a51"
        strokeWidth="1.5"
      />
      <line
        x1="148"
        y1="140"
        x2="172"
        y2="140"
        stroke="#015a51"
        strokeWidth="1.5"
      />

      {/* Right window */}
      <rect x="222" y="130" width="24" height="20" fill="#b7dfd8" rx="1" />
      <line
        x1="234"
        y1="130"
        x2="234"
        y2="150"
        stroke="#015a51"
        strokeWidth="1.5"
      />
      <line
        x1="222"
        y1="140"
        x2="246"
        y2="140"
        stroke="#015a51"
        strokeWidth="1.5"
      />

      {/* Chimney */}
      <rect x="245" y="75" width="16" height="40" fill="#00423b" rx="1" />

      {/* Path to door */}
      <path d="M196 185 L188 210 L204 210 Z" fill="#93cac1" opacity="0.4" />
    </svg>
  );
}
