export default function FoodIllustration() {
  return (
    <svg className="food-illustration" viewBox="0 0 460 290" role="img" aria-label="Illustration of a colorful bowl of food">
      <defs>
        <pattern id="dots" width="13" height="13" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#78529e" opacity=".28" /></pattern>
        <linearGradient id="bowl" x2="0" y2="1"><stop stopColor="#a67cdb" /><stop offset="1" stopColor="#603e91" /></linearGradient>
      </defs>
      <rect x="8" y="8" width="444" height="274" rx="30" fill="#e5d5fa" />
      <rect x="8" y="8" width="444" height="274" rx="30" fill="url(#dots)" />
      <ellipse cx="231" cy="239" rx="140" ry="15" fill="#68428e" opacity=".18" />
      <g fill="none" stroke="#78529e" strokeWidth="4" strokeLinecap="round" opacity=".75">
        <path d="M190 75c-14-15 12-20 0-36M228 68c-13-13 13-21 0-39M263 75c-12-12 11-18 2-30" />
      </g>
      <path d="M92 144c6 61 57 103 137 103s132-42 139-103Z" fill="url(#bowl)" stroke="#553779" strokeWidth="4" />
      <path d="M122 190c53 24 164 30 216-1" fill="none" stroke="#dfb8ff" strokeWidth="5" />
      <ellipse cx="230" cy="143" rx="139" ry="55" fill="#ffe6a8" stroke="#553779" strokeWidth="5" />
      <g fill="#628343" stroke="#496535" strokeWidth="2">
        <path d="M111 137q-15-30 13-29 24-17 35 8 10 25-22 33Z" /><path d="M149 115q3-31 26-26 23 3 24 26-9 21-32 24Z" />
        <path d="M272 110q18-28 36-10 25-8 34 17 4 24-22 30Z" /><path d="M306 152q20-28 37-12 15 21-13 30Z" />
      </g>
      <g fill="#e99739" stroke="#b76c27" strokeWidth="2">
        <path d="m171 132 26-17 22 15-10 20-28 3Z" /><path d="m214 109 25-12 21 16-7 20-28 1Z" />
        <path d="m205 154 22-18 26 10-3 23-28 8Z" /><path d="m259 129 21-13 24 13-7 20-27 4Z" />
        <path d="m146 157 20-17 21 14-7 20-24 1Z" />
      </g>
      <g fill="#c9573d" stroke="#9e3e2b" strokeWidth="2">
        <circle cx="139" cy="130" r="10" /><circle cx="192" cy="164" r="9" /><circle cx="266" cy="165" r="11" /><circle cx="311" cy="118" r="9" />
      </g>
      <g fill="#fff0c6"><ellipse cx="183" cy="130" rx="8" ry="3" transform="rotate(-25 183 130)" /><ellipse cx="237" cy="116" rx="8" ry="3" /><ellipse cx="232" cy="154" rx="9" ry="3" transform="rotate(22 232 154)" /><ellipse cx="283" cy="136" rx="8" ry="3" /></g>
      <g stroke="#78529e" strokeWidth="3" strokeLinecap="round"><path d="m63 80 8 5m-3-18 5 10m313 94 10 3m-14 5 8 7" /></g>
    </svg>
  );
}
