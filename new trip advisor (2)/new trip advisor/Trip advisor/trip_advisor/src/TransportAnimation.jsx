import './transport-animation.css';

// Bicycle > car > bus > train > ship > plane, white outline loop (21s)
// Usage: render <TravelAnimation /> inside .hero-right, right after the AI card.
export default function TravelAnimation() {
  return (
    <div className="travel-anim" aria-hidden="true">
      <svg viewBox="0 0 320 140">
        <line className="ground" x1="6" y1="122" x2="314" y2="122"/>
        <g className="v bike" style={{ '--d': '0s' }}>
          <path pathLength="1" d="M90 100L130 66H196L150 100Z M130 66L150 100 M196 66L230 100 M196 66L192 54H204 M122 62H138 M144 106H156"/>
          <circle pathLength="1" cx="90" cy="100" r="22"/>
          <path className="spin" pathLength="1" d="M71 100H109M90 81V119"/>
          <circle pathLength="1" cx="230" cy="100" r="22"/>
          <path className="spin" pathLength="1" d="M211 100H249M230 81V119"/>
        </g>
        <g className="v car" style={{ '--d': '3.5s' }}>
          <path pathLength="1" d="M65 107V104H28V88Q28 80 38 78L80 72L104 48Q107 45 112 45H186Q192 45 196 49L216 72L252 78Q264 80 264 90V104H230V107"/>
          <path pathLength="1" d="M95 104H200"/>
          <path pathLength="1" d="M116 52L108 72H150V52ZM158 52V72H196L184 52Z"/>
          <circle pathLength="1" cx="80" cy="107" r="15"/>
          <path className="spin" pathLength="1" d="M69 107H91M80 96V118"/>
          <circle pathLength="1" cx="215" cy="107" r="15"/>
          <path className="spin" pathLength="1" d="M204 107H226M215 96V118"/>
        </g>
        <g className="v bus" style={{ '--d': '7s' }}>
          <path pathLength="1" d="M56 104H24V56Q24 46 34 46H262Q276 46 282 58L296 92V104H254"/>
          <path pathLength="1" d="M226 104H84"/>
          <path pathLength="1" d="M36 56H84V76H36ZM94 56H142V76H94ZM152 56H200V76H152ZM210 56H256V76H210Z M266 56H274Q280 64 284 76H266Z M24 86H292"/>
          <circle pathLength="1" cx="70" cy="108" r="14"/>
          <path className="spin" pathLength="1" d="M60 108H80M70 98V118"/>
          <circle pathLength="1" cx="240" cy="108" r="14"/>
          <path className="spin" pathLength="1" d="M230 108H250M240 98V118"/>
        </g>
        <g className="v train" style={{ '--d': '10.5s' }}>
          <path pathLength="1" d="M20 102V62Q20 48 34 48H250Q282 52 298 92L300 102Z"/>
          <path pathLength="1" d="M36 58H66V76H36ZM76 58H106V76H76ZM116 58H146V76H116ZM156 58H186V76H156ZM196 58H226V76H196Z"/>
          <path pathLength="1" d="M236 58H258Q270 66 278 80H236Z"/>
          <path pathLength="1" d="M20 86H292 M160 48L168 38H184 M20 102H300"/>
          <circle pathLength="1" cx="60" cy="113" r="9"/>
          <path className="spin" pathLength="1" d="M54 113H66M60 107V119"/>
          <circle pathLength="1" cx="120" cy="113" r="9"/>
          <path className="spin" pathLength="1" d="M114 113H126M120 107V119"/>
          <circle pathLength="1" cx="200" cy="113" r="9"/>
          <path className="spin" pathLength="1" d="M194 113H206M200 107V119"/>
          <circle pathLength="1" cx="260" cy="113" r="9"/>
          <path className="spin" pathLength="1" d="M254 113H266M260 107V119"/>
        </g>
        <g className="float">
          <g className="v ship" style={{ '--d': '14s' }}>
            <path pathLength="1" d="M30 86H290L262 112Q258 116 252 116H66Q60 116 56 112Z"/>
            <path pathLength="1" d="M90 86V62H210V86 M120 62V44H180V62 M140 44V28H160V44 M140 34H160 M250 86V50L270 58L250 66"/>
            <path pathLength="1" d="M105 74H115 M130 74H140 M155 74H165 M180 74H190"/>
            <path pathLength="1" d="M10 122Q25 114 40 122T70 122T100 122T130 122T160 122T190 122T220 122T250 122T280 122T310 122"/>
          </g>
        </g>
        <g className="float">
          <g className="v plane" style={{ '--d': '17.5s' }}>
            <path pathLength="1" d="M20 70Q20 60 40 58H250Q300 60 306 72Q300 84 250 86H40Q20 84 20 70Z"/>
            <path pathLength="1" d="M142 86L108 116H140L204 86"/>
            <path pathLength="1" d="M142 58L108 28H140L204 58"/>
            <path pathLength="1" d="M34 58L20 30H50L76 58"/>
            <path pathLength="1" d="M96 72H100 M116 72H120 M136 72H140 M156 72H160 M176 72H180 M196 72H200 M216 72H220"/>
            <circle pathLength="1" cx="270" cy="70" r="4"/>
          </g>
        </g>
      </svg>
    </div>
  );
}
