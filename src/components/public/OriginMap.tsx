export default function OriginMap() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      <svg viewBox="0 0 400 600" className="w-full h-auto">
        {/* Simplified Peru silhouette */}
        <path
          d="M200 40 L280 80 L320 140 L340 220 L360 300 L340 380 L300 440 L260 500 L220 560 L180 540 L140 480 L100 420 L80 360 L60 280 L80 200 L120 140 L160 80 Z"
          fill="#d4e4d0"
          stroke="#9cb896"
          strokeWidth="2"
        />

        {/* Huánuco marker */}
        <g transform="translate(180, 260)">
          <circle r="8" fill="currentColor" className="text-espresso-500" />
          <circle r="15" fill="none" stroke="currentColor" strokeWidth="2" className="text-espresso-300" opacity="0.5">
            <animate attributeName="r" values="12;20;12" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite" />
          </circle>
          <text x="20" y="5" className="text-sm font-sans font-600" fill="currentColor">Huánuco</text>
        </g>

        {/* Puno marker */}
        <g transform="translate(260, 420)">
          <circle r="6" fill="currentColor" className="text-sage-500" />
          <text x="16" y="4" className="text-xs font-sans font-500" fill="currentColor">Puno</text>
          <text x="16" y="18" className="text-[10px] font-sans" fill="currentColor" opacity="0.6">1800 msnm</text>
        </g>

        {/* Cusco marker */}
        <g transform="translate(230, 380)">
          <circle r="6" fill="currentColor" className="text-sage-500" />
          <text x="16" y="4" className="text-xs font-sans font-500" fill="currentColor">Cusco</text>
          <text x="16" y="18" className="text-[10px] font-sans" fill="currentColor" opacity="0.6">Quillabamba</text>
        </g>

        {/* Junín marker */}
        <g transform="translate(160, 300)">
          <circle r="5" fill="currentColor" className="text-sage-500" />
          <text x="-70" y="4" className="text-xs font-sans font-500" fill="currentColor">Junín</text>
        </g>

        {/* Lines connecting coffee origins to Huánuco */}
        <line x1="180" y1="260" x2="260" y2="420" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-espresso-300" opacity="0.4" />
        <line x1="180" y1="260" x2="230" y2="380" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-espresso-300" opacity="0.4" />
        <line x1="180" y1="260" x2="160" y2="300" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-espresso-300" opacity="0.4" />
      </svg>
    </div>
  )
}
