'use client'

interface RobotSpriteProps {
  isWalking?: boolean
  size?: number
}

export default function RobotSprite({ isWalking = false, size = 56 }: RobotSpriteProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ imageRendering: 'pixelated', filter: 'drop-shadow(0 0 6px #00FFFF88)' }}
      className={isWalking ? 'animate-robot-walk' : ''}
    >
      {/* Antenna */}
      <line x1="24" y1="6" x2="24" y2="1" stroke="#FFD700" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="1" r="2.5" fill="#FFD700" />

      {/* Head */}
      <rect x="12" y="6" width="24" height="18" rx="3" fill="#1E88E5" />
      <rect x="13" y="7" width="22" height="16" rx="2" fill="#1565C0" />

      {/* Visor */}
      <rect x="14" y="9" width="20" height="10" rx="2" fill="#00FFFF" opacity="0.85" />
      <rect x="14" y="9" width="20" height="5" rx="2" fill="white" opacity="0.12" />

      {/* Eye glow inside visor */}
      <circle cx="20" cy="14" r="3" fill="#0D47A1" />
      <circle cx="20" cy="14" r="2" fill="#00FFFF" />
      <circle cx="21" cy="13" r="0.8" fill="white" opacity="0.8" />

      <circle cx="28" cy="14" r="3" fill="#0D47A1" />
      <circle cx="28" cy="14" r="2" fill="#00FFFF" />
      <circle cx="29" cy="13" r="0.8" fill="white" opacity="0.8" />

      {/* Neck */}
      <rect x="20" y="24" width="8" height="3" fill="#0D47A1" />

      {/* Body */}
      <rect x="9" y="27" width="30" height="18" rx="3" fill="#1565C0" />
      <rect x="10" y="28" width="28" height="16" rx="2" fill="#1976D2" />

      {/* Chest panel */}
      <rect x="16" y="31" width="16" height="9" rx="2" fill="#0D47A1" />
      <circle cx="20" cy="34" r="2.5" fill="#00FFFF" opacity="0.9" />
      <circle cx="28" cy="34" r="2.5" fill="#00FF7F" opacity="0.9" />
      <rect x="17" y="38" width="14" height="1.5" rx="0.75" fill="#00FFFF" opacity="0.5" />

      {/* Arms */}
      <rect x="1" y="28" width="8" height="12" rx="3" fill="#1565C0" />
      <rect x="39" y="28" width="8" height="12" rx="3" fill="#1565C0" />
      {/* Hand */}
      <rect x="0" y="38" width="10" height="5" rx="2" fill="#1976D2" />
      <rect x="38" y="38" width="10" height="5" rx="2" fill="#1976D2" />

      {/* Legs (animated when walking) */}
      <g style={{ transformOrigin: '17px 45px' }}>
        <rect x="13" y="45" width="8" height="9" rx="2" fill="#1565C0" />
        {/* Foot */}
        <rect x="11" y="52" width="12" height="4" rx="2" fill="#1976D2" />
      </g>
      <g style={{ transformOrigin: '31px 45px' }}>
        <rect x="27" y="45" width="8" height="9" rx="2" fill="#1565C0" />
        {/* Foot */}
        <rect x="25" y="52" width="12" height="4" rx="2" fill="#1976D2" />
      </g>

      {/* Shine effect on body */}
      <rect x="10" y="28" width="28" height="3" rx="2" fill="white" opacity="0.06" />
    </svg>
  )
}
