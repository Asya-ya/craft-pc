import type { SVGProps } from "react";

export type ProductSpecIconName =
  | "cpu"
  | "gpu"
  | "motherboard"
  | "memory"
  | "storage"
  | "case"
  | "power"
  | "cooling";

type ProductSpecIconProps = SVGProps<SVGSVGElement> & {
  name: ProductSpecIconName;
};

const sharedProps = {
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 1.6,
  vectorEffect: "non-scaling-stroke" as const,
};

export function ProductSpecIcon({ name, ...props }: ProductSpecIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      {...sharedProps}
      {...props}
    >
      {name === "cpu" && (
        <>
          <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
          <rect x="9.25" y="9.25" width="5.5" height="5.5" rx="1" />
          <path d="M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3" />
        </>
      )}

      {name === "gpu" && (
        <>
          <rect x="3" y="6.5" width="17" height="10.5" rx="2" />
          <circle cx="8" cy="11.75" r="3" />
          <circle cx="15" cy="11.75" r="3" />
          <path d="M20 9h1.5v5.5H20M6 17v2M9 17v2M12 17v2" />
        </>
      )}

      {name === "motherboard" && (
        <>
          <rect x="4" y="3.5" width="16" height="17" rx="2" />
          <rect x="7" y="6.5" width="6.5" height="6.5" rx="1" />
          <circle cx="16.75" cy="7.25" r="1" />
          <path d="M16.75 10v4.5H13M7 16h10M7 18h6M16.75 17.9v.1" />
        </>
      )}

      {name === "memory" && (
        <>
          <path d="M3 8h18v8H3zM6 16v2M9 16v2M12 16v2M15 16v2M18 16v2" />
          <rect x="5.5" y="10.25" width="3" height="3.5" rx=".5" />
          <rect x="10.5" y="10.25" width="3" height="3.5" rx=".5" />
          <rect x="15.5" y="10.25" width="3" height="3.5" rx=".5" />
        </>
      )}

      {name === "storage" && (
        <>
          <rect x="3" y="7" width="18" height="10" rx="2" />
          <path d="M6 10h6M6 13h9M18 10v4M21 11h-2M21 14h-2" />
        </>
      )}

      {name === "case" && (
        <>
          <rect x="6" y="2.75" width="12" height="18.5" rx="2" />
          <path d="M8.75 6h6.5" />
          <circle cx="12" cy="13.5" r="3.5" />
          <path d="M12 10v7M8.5 13.5h7M15.5 18.5h.01" />
        </>
      )}

      {name === "power" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="9" cy="12" r="4" />
          <path d="M9 8v8M5 12h8M16 9.5h2M16 12h2M16 14.5h2" />
        </>
      )}

      {name === "cooling" && (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="1.5" />
          <path d="M12 10.5c-1.6-2.8-.9-4.9.9-5.5 1.8-.6 3.2 1.3 2.4 3.4-.5 1.3-1.7 2.2-3.3 2.1ZM13.5 12c2.8-1.6 4.9-.9 5.5.9.6 1.8-1.3 3.2-3.4 2.4-1.3-.5-2.2-1.7-2.1-3.3ZM12 13.5c1.6 2.8.9 4.9-.9 5.5-1.8.6-3.2-1.3-2.4-3.4.5-1.3 1.7-2.2 3.3-2.1ZM10.5 12c-2.8 1.6-4.9.9-5.5-.9-.6-1.8 1.3-3.2 3.4-2.4 1.3.5 2.2 1.7 2.1 3.3Z" />
        </>
      )}
    </svg>
  );
}
