import type { Ref } from "react";

type CarProps = {
  leftWheel?: Ref<SVGLineElement>;
  rightWheel?: Ref<SVGLineElement>;
};

/** Top view of the Bluetooth car, front (LCD side) pointing up. */
export function Car({ leftWheel, rightWheel }: CarProps) {
  return (
    <svg viewBox="0 0 200 260" className="block w-full h-auto" aria-hidden="true">
      <defs>
        <pattern id="holes" width="6" height="6" patternUnits="userSpaceOnUse">
          <circle cx="3" cy="3" r="1.1" fill="#7a3210" />
        </pattern>
      </defs>

      {/* wheels and motors */}
      {[
        { x: 25, ref: leftWheel },
        { x: 175, ref: rightWheel },
      ].map(({ x, ref }) => (
        <g key={x}>
          <rect x={x - 14} y="62" width="28" height="72" rx="7" fill="#0a1445" />
          <line
            ref={ref}
            x1={x}
            y1="66"
            x2={x}
            y2="130"
            stroke="#33407f"
            strokeWidth="22"
            strokeDasharray="4 5"
          />
        </g>
      ))}
      <rect x="40" y="84" width="34" height="28" rx="3" fill="#ffc71f" />
      <rect x="126" y="84" width="34" height="28" rx="3" fill="#ffc71f" />

      {/* acrylic chassis */}
      <path
        d="M56 74C56 44 74 26 100 26s44 18 44 48v154a14 14 0 0 1-14 14H70a14 14 0 0 1-14-14z"
        fill="#c9d4ff"
        stroke="#fff"
        strokeWidth="2"
      />

      {/* battery holder */}
      <rect x="62" y="62" width="76" height="60" rx="3" fill="#0a1445" />
      {[65, 79, 93, 107].map((y, i) => (
        <g key={y}>
          <rect x="66" y={y} width="68" height="12" rx="3" fill="#2f62c9" />
          <rect x={i % 2 ? 66 : 112} y={y} width="22" height="12" rx="3" fill="#d98a4e" />
        </g>
      ))}

      {/* perfboard with the driver, regulator, Bluetooth and Uno */}
      <rect x="60" y="128" width="80" height="104" rx="2" fill="#b5551f" />
      <rect x="60" y="128" width="80" height="104" fill="url(#holes)" />
      <rect x="68" y="134" width="30" height="13" rx="1" fill="#0a1445" />
      <path d="M71 134v-3M76 134v-3M81 134v-3M86 134v-3M91 134v-3M95 134v-3M71 150v-3M76 150v-3M81 150v-3M86 150v-3M91 150v-3M95 150v-3" stroke="#dfe5ff" strokeWidth="1.6" />
      <rect x="106" y="133" width="28" height="17" rx="1" fill="#2450c4" />
      <rect x="110" y="137" width="9" height="9" fill="#6f9bff" />
      <circle cx="126" cy="141.5" r="4.5" fill="#dfe5ff" />
      <rect x="63" y="158" width="11" height="32" rx="1" fill="#2450c4" />
      <rect x="80" y="156" width="54" height="70" rx="2" fill="#0e7490" />
      <rect x="83" y="159" width="4" height="50" fill="#0a1445" />
      <rect x="127" y="159" width="4" height="50" fill="#0a1445" />
      <rect x="92" y="166" width="30" height="50" rx="3" fill="#0a1445" />
      <rect x="92" y="166" width="30" height="16" rx="3" fill="#ffc71f" />

      {/* ribbon from the Uno to the display */}
      {["#ffc71f", "#6f9bff", "#3ecf8e", "#b98cff"].map((color, i) => (
        <path
          key={color}
          d={`M${128 + i * 2.6} 160C${146 + i * 2.6} 130 ${148 + i * 2.6} 80 ${122 + i * 2.6} 44`}
          fill="none"
          stroke={color}
          strokeWidth="2.4"
        />
      ))}

      {/* 16x2 display */}
      <rect x="36" y="12" width="128" height="36" rx="2" fill="#157a53" />
      <rect x="46" y="17" width="108" height="26" rx="2" fill="#0a1445" />
      <rect x="52" y="21" width="96" height="18" fill="#3a57ff" />
      <path d="M58 27h34M58 33h24M112 27h30" stroke="#fff" strokeWidth="3" strokeDasharray="4 2" />
    </svg>
  );
}
