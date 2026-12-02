import type { CSSProperties } from "react";

const routes = [
  "M600 360 C565 320 545 275 520 230 C500 190 465 155 420 140",
  "M600 360 C655 330 700 275 760 250",
  "M600 360 C690 375 775 395 870 410",
  "M600 360 C520 345 450 325 365 315",
  "M600 360 C515 370 445 390 360 395",
  "M600 360 C520 405 470 440 430 470 C405 505 397 555 380 620 C365 655 330 680 285 690",
  "M600 360 C610 435 620 510 650 560 C675 605 700 635 735 650",
  "M650 560 C655 610 645 665 630 710",
];

type DeliveryCity = {
  name: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: "start" | "middle" | "end";
  hub?: boolean;
  major?: boolean;
};

const cities: readonly DeliveryCity[] = [
  { name: "Екатеринбург", x: 600, y: 360, labelX: 600, labelY: 307, anchor: "middle", hub: true },
  { name: "Нижний Тагил", x: 420, y: 140, labelX: 420, labelY: 102, anchor: "middle" },
  { name: "Невьянск", x: 520, y: 230, labelX: 550, labelY: 221, anchor: "start" },
  { name: "Березовский", x: 760, y: 250, labelX: 792, labelY: 241, anchor: "start" },
  { name: "Каменск-Уральский", x: 870, y: 410, labelX: 900, labelY: 401, anchor: "start" },
  { name: "Первоуральск", x: 365, y: 315, labelX: 334, labelY: 305, anchor: "end" },
  { name: "Ревда", x: 360, y: 395, labelX: 325, labelY: 403, anchor: "end" },
  { name: "Снежинск", x: 430, y: 470, labelX: 458, labelY: 478, anchor: "start" },
  { name: "Касли", x: 410, y: 520, labelX: 438, labelY: 528, anchor: "start" },
  { name: "Озёрск", x: 397, y: 570, labelX: 425, labelY: 578, anchor: "start" },
  { name: "Кыштым", x: 380, y: 620, labelX: 408, labelY: 628, anchor: "start" },
  { name: "Миасс", x: 285, y: 690, labelX: 315, labelY: 698, anchor: "start" },
  { name: "Челябинск", x: 650, y: 560, labelX: 682, labelY: 552, anchor: "start", major: true },
  { name: "Копейск", x: 735, y: 650, labelX: 765, labelY: 658, anchor: "start" },
  { name: "Южноуральск", x: 630, y: 710, labelX: 660, labelY: 718, anchor: "start" },
];

export function DeliveryMap() {
  return (
    <svg
      viewBox="0 0 1200 760"
      role="img"
      aria-labelledby="delivery-map-title delivery-map-description"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <title id="delivery-map-title">Карта доставки CraftPC по Уралу</title>
      <desc id="delivery-map-description">
        Маршруты доставки из Екатеринбурга в города Свердловской и Челябинской областей.
      </desc>

      <defs>
        <radialGradient id="delivery-map-light" cx="50%" cy="47%" r="58%">
          <stop offset="0%" stopColor="#f06fb2" stopOpacity="0.16" />
          <stop offset="50%" stopColor="#8b3d72" stopOpacity="0.055" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="delivery-route-gradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffacd7" />
          <stop offset="45%" stopColor="#f06fb2" />
          <stop offset="100%" stopColor="#a866ff" />
        </linearGradient>
        <pattern id="delivery-map-grid" width="48" height="48" patternUnits="userSpaceOnUse">
          <path d="M48 0H0V48" fill="none" stroke="#ffffff" strokeOpacity="0.026" />
        </pattern>
        <filter id="delivery-route-glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="7" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="delivery-node-glow" x="-180%" y="-180%" width="460%" height="460%">
          <feGaussianBlur stdDeviation="9" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="1200" height="760" fill="#0a090c" />
      <rect width="1200" height="760" fill="url(#delivery-map-grid)" />
      <rect width="1200" height="760" fill="url(#delivery-map-light)" />

      <g className="delivery-contours" fill="none" stroke="#f06fb2" strokeWidth="1.5">
        <path d="M50 145 185 70 345 92 430 46 585 80 690 38 820 92 1010 55 1160 135 1120 270 1175 405 1088 540 1120 695 950 720 810 684 660 735 520 700 390 742 245 680 80 710 105 555 35 430 82 300Z" />
        <path d="M140 230 265 165 385 185 485 125 625 155 760 110 900 165 1045 142 1100 255 1065 365 1115 485 1020 610 880 620 760 680 615 640 490 685 350 630 205 655 155 525 85 410Z" />
        <path d="M245 285 350 240 460 255 545 210 670 235 790 190 905 235 1000 220 1035 320 995 425 1030 520 925 570 820 550 730 610 610 570 505 625 415 570 300 585 268 480 210 390Z" />
      </g>

      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        {routes.map((route, index) => {
          const routeStyle = { "--route-delay": `${180 + index * 90}ms` } as CSSProperties;
          return (
            <g key={route} style={routeStyle}>
              <path d={route} className="delivery-route-shadow" />
              <path d={route} pathLength="1" className="delivery-route" />
              <path d={route} pathLength="1" className="delivery-route-flow" />
            </g>
          );
        })}
      </g>

      <g>
        {cities.map((city, index) => {
          const cityStyle = { "--city-delay": `${480 + index * 65}ms` } as CSSProperties;
          return (
            <g key={city.name} style={cityStyle} className={`delivery-city ${city.hub ? "delivery-city-hub" : ""}`}>
              <circle cx={city.x} cy={city.y} r={city.hub ? 35 : city.major ? 22 : 14} className="delivery-city-pulse" />
              <circle cx={city.x} cy={city.y} r={city.hub ? 23 : city.major ? 15 : 9} className="delivery-city-node" />
              <circle cx={city.x} cy={city.y} r={city.hub ? 9 : city.major ? 6 : 3.5} className="delivery-city-core" />
              <text
                x={city.labelX}
                y={city.labelY}
                textAnchor={city.anchor}
                className={`delivery-city-label ${city.hub ? "delivery-city-label-hub" : city.major ? "delivery-city-label-major" : ""}`}
              >
                {city.name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
