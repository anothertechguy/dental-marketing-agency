// Custom illustrative product mockups — no stock imagery, no fabricated client
// results. Numbers shown are conservative examples for demonstration only.

export function DashboardMockup({ className = '' }) {
  return (
    <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reporting dashboard mockup">
      <rect width="400" height="300" fill="#FBF8F2" />
      <rect x="20" y="20" width="360" height="260" rx="8" fill="#fff" stroke="rgba(20,18,16,.10)" />
      <text x="36" y="45" fontFamily="Inter,sans-serif" fontSize="9" letterSpacing="1.6" fill="#6E655B" fontWeight="700">PRACTICE PERFORMANCE</text>
      <circle cx="330" cy="42" r="3" fill="#A9822F" />
      <text x="338" y="45" fontFamily="Inter,sans-serif" fontSize="8" letterSpacing="1.2" fill="#A9822F" fontWeight="700">LIVE</text>
      <text x="36" y="88" fontFamily="Georgia,serif" fontSize="34" fill="#141210" fontWeight="600">$182</text>
      <text x="132" y="88" fontFamily="Inter,sans-serif" fontSize="10" fill="#2E7D4F" fontWeight="700">▼ 24%</text>
      <text x="36" y="104" fontFamily="Inter,sans-serif" fontSize="9" letterSpacing="1" fill="#6E655B">COST PER BOOKED PATIENT</text>
      <line x1="36" y1="128" x2="364" y2="128" stroke="rgba(20,18,16,.06)" />
      <line x1="36" y1="160" x2="364" y2="160" stroke="rgba(20,18,16,.06)" />
      <line x1="36" y1="192" x2="364" y2="192" stroke="rgba(20,18,16,.06)" />
      <path d="M40,150 L100,158 L160,148 L220,170 L280,185 L344,205" fill="none" stroke="#A9822F" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M40,150 L100,158 L160,148 L220,170 L280,185 L344,205 L344,215 L40,215 Z" fill="#A9822F" opacity="0.08" />
      <circle cx="344" cy="205" r="4" fill="#A9822F" stroke="#fff" strokeWidth="1.5" />
      <line x1="36" y1="234" x2="364" y2="234" stroke="rgba(20,18,16,.08)" />
      <text x="36" y="254" fontFamily="Inter,sans-serif" fontSize="8" letterSpacing=".8" fill="#6E655B">NEW PATIENTS</text>
      <text x="36" y="270" fontFamily="Georgia,serif" fontSize="16" fill="#141210" fontWeight="600">37</text>
      <text x="150" y="254" fontFamily="Inter,sans-serif" fontSize="8" letterSpacing=".8" fill="#6E655B">AD SPEND</text>
      <text x="150" y="270" fontFamily="Georgia,serif" fontSize="16" fill="#141210" fontWeight="600">$6,740</text>
      <text x="270" y="254" fontFamily="Inter,sans-serif" fontSize="8" letterSpacing=".8" fill="#6E655B">RETURN</text>
      <text x="270" y="270" fontFamily="Georgia,serif" fontSize="16" fill="#A9822F" fontWeight="600">2.6×</text>
    </svg>
  )
}

export function TranscriptMockup({ className = '' }) {
  return (
    <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="AI front desk text conversation mockup">
      <rect width="400" height="300" fill="#F3ECE0" />
      <rect x="20" y="18" width="360" height="264" rx="10" fill="#FBF8F2" stroke="rgba(20,18,16,.10)" />
      <text x="200" y="40" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" letterSpacing="1" fill="#9A9082">MISSED CALL · RECOVERED IN 12 SEC</text>
      <rect x="150" y="52" width="210" height="46" rx="12" fill="#141210" />
      <text x="164" y="70" fontFamily="Inter,sans-serif" fontSize="9.5" fill="#FBF8F2">Hi! This is Lakeview Dental —</text>
      <text x="164" y="84" fontFamily="Inter,sans-serif" fontSize="9.5" fill="#FBF8F2">sorry we missed you. Can we help?</text>
      <text x="164" y="93" fontFamily="Inter,sans-serif" fontSize="6" fill="#D8B45E" letterSpacing=".5">AUTOMATED · 6:41 PM</text>
      <rect x="40" y="108" width="200" height="34" rx="12" fill="#fff" stroke="rgba(20,18,16,.10)" />
      <text x="54" y="128" fontFamily="Inter,sans-serif" fontSize="9.5" fill="#141210">Yes! Anything open Thursday?</text>
      <rect x="150" y="152" width="210" height="46" rx="12" fill="#141210" />
      <text x="164" y="170" fontFamily="Inter,sans-serif" fontSize="9.5" fill="#FBF8F2">Thursday 2:30 PM is open with Dr.</text>
      <text x="164" y="184" fontFamily="Inter,sans-serif" fontSize="9.5" fill="#FBF8F2">Kimes. Want me to book it?</text>
      <rect x="100" y="208" width="140" height="34" rx="12" fill="#fff" stroke="rgba(20,18,16,.10)" />
      <text x="114" y="228" fontFamily="Inter,sans-serif" fontSize="9.5" fill="#141210">Yes please 🙏</text>
      <rect x="120" y="252" width="160" height="22" rx="11" fill="#EAF3EC" stroke="#2E7D4F" strokeOpacity=".3" />
      <text x="200" y="266" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="9" fill="#2E7D4F" fontWeight="700">✓ Appointment booked</text>
    </svg>
  )
}

export function ViewfinderMockup({ className = '' }) {
  return (
    <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="On-site production camera viewfinder mockup">
      <defs>
        <linearGradient id="rmGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#241E1A" />
          <stop offset="1" stopColor="#15110E" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#rmGrad)" />
      <ellipse cx="200" cy="250" rx="150" ry="40" fill="#000" opacity=".25" />
      <rect x="150" y="150" width="100" height="90" rx="10" fill="#2C2622" />
      <rect x="165" y="120" width="70" height="44" rx="10" fill="#332C27" />
      <circle cx="200" cy="108" r="20" fill="#3A322C" />
      <path d="M120 130 Q135 90 160 120" stroke="#4A413A" strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="118" cy="132" r="10" fill="#D8B45E" opacity=".5" />
      <g stroke="#FBF8F2" strokeOpacity=".18" strokeWidth="1">
        <line x1="133" y1="20" x2="133" y2="280" /><line x1="266" y1="20" x2="266" y2="280" />
        <line x1="20" y1="106" x2="380" y2="106" /><line x1="20" y1="193" x2="380" y2="193" />
      </g>
      <g stroke="#FBF8F2" strokeOpacity=".7" strokeWidth="2" fill="none">
        <path d="M28 44 L28 28 L44 28" /><path d="M356 28 L372 28 L372 44" />
        <path d="M28 256 L28 272 L44 272" /><path d="M356 272 L372 272 L372 256" />
      </g>
      <rect x="170" y="86" width="60" height="44" fill="none" stroke="#D8B45E" strokeWidth="1.5" strokeOpacity=".8" />
      <circle cx="40" cy="52" r="5" fill="#D64545" />
      <text x="52" y="56" fontFamily="Inter,sans-serif" fontSize="11" fill="#FBF8F2" fontWeight="600" letterSpacing="1">REC 00:14:22</text>
      <text x="40" y="255" fontFamily="Inter,sans-serif" fontSize="9" fill="#FBF8F2" opacity=".8" letterSpacing="1.5">f/2.8   1/50   ISO 400   4K</text>
      <text x="360" y="255" textAnchor="end" fontFamily="Inter,sans-serif" fontSize="9" fill="#D8B45E" letterSpacing="1">MMDP FILM</text>
    </svg>
  )
}

export function VideoCallMockup({ className = '' }) {
  return (
    <svg viewBox="0 0 400 300" className={className} xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Strategy video call mockup">
      <rect width="400" height="300" fill="#15110E" />
      <rect x="16" y="16" width="368" height="230" rx="10" fill="#241E1A" />
      <circle cx="200" cy="112" r="40" fill="#332C27" />
      <text x="200" y="124" textAnchor="middle" fontFamily="Georgia,serif" fontSize="34" fill="#D8B45E" fontWeight="600">S</text>
      <rect x="150" y="200" width="100" height="22" rx="5" fill="#000" opacity=".4" />
      <text x="200" y="215" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="10" fill="#FBF8F2">Your strategist</text>
      <rect x="286" y="150" width="86" height="86" rx="8" fill="#2C2622" stroke="#D8B45E" strokeOpacity=".3" />
      <circle cx="329" cy="184" r="20" fill="#3A322C" />
      <text x="329" y="191" textAnchor="middle" fontFamily="Georgia,serif" fontSize="16" fill="#9A9082" fontWeight="600">DR</text>
      <text x="329" y="224" textAnchor="middle" fontFamily="Inter,sans-serif" fontSize="8" fill="#FBF8F2">You</text>
      <circle cx="34" cy="34" r="3" fill="#D64545" />
      <text x="44" y="38" fontFamily="Inter,sans-serif" fontSize="9" fill="#FBF8F2" letterSpacing=".8">MMDP · Monthly review</text>
      <circle cx="160" cy="270" r="16" fill="#2C2622" /><path d="M156 264 h8 v10 a4 4 0 0 1 -8 0 z" fill="#FBF8F2" />
      <circle cx="200" cy="270" r="16" fill="#2C2622" /><rect x="192" y="264" width="16" height="12" rx="2" fill="#FBF8F2" />
      <circle cx="240" cy="270" r="16" fill="#D64545" /><path d="M232 270 q8 -7 16 0" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" />
    </svg>
  )
}
