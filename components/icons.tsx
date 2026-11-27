import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.65,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export function ArrowRight(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

export function ArrowUpRight(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} width="16" height="16" {...props}>
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  );
}

export function Plus(props: IconProps) {
  return (
    <svg {...base} width="18" height="18" {...props}>
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function Phone(props: IconProps) {
  return (
    <svg {...base} width="17" height="17" {...props}>
      <path d="M6.2 3.5h3l1.4 3.6-2 1.4a12 12 0 0 0 5.9 5.9l1.4-2 3.6 1.4v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.2 5.7a2 2 0 0 1 2-2.2Z" />
    </svg>
  );
}

export function Mail(props: IconProps) {
  return (
    <svg {...base} width="17" height="17" {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.8 7 8.2 6 8.2-6" />
    </svg>
  );
}

export function MapPin(props: IconProps) {
  return (
    <svg {...base} width="17" height="17" {...props}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );
}

export function WhatsApp(props: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="17"
      height="17"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.74.46 3.44 1.32 4.94L2 22l5.36-1.4a9.83 9.83 0 0 0 4.68 1.19h.01c5.43 0 9.83-4.4 9.83-9.84C21.88 6.4 17.47 2 12.04 2Zm0 17.98h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.81.83-3.02-.2-.31a8.16 8.16 0 0 1-1.25-4.3c0-4.52 3.68-8.19 8.2-8.19a8.19 8.19 0 0 1 8.18 8.2c0 4.52-3.68 8.2-8.18 8.2Zm4.5-6.13c-.25-.13-1.46-.72-1.68-.8-.23-.08-.39-.13-.55.13-.16.25-.64.8-.79.96-.14.17-.29.19-.54.07a6.7 6.7 0 0 1-1.97-1.22 7.4 7.4 0 0 1-1.36-1.7c-.14-.25-.02-.38.1-.5.12-.13.25-.29.37-.44.13-.15.17-.25.25-.42.08-.16.04-.31-.02-.44-.06-.13-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42h-.47c-.16 0-.42.06-.64.31-.22.25-.84.82-.84 2 0 1.19.86 2.33.98 2.5.12.16 1.69 2.6 4.1 3.64.57.25 1.02.4 1.37.5.58.19 1.1.16 1.51.1.46-.07 1.43-.59 1.63-1.15.2-.56.2-1.04.14-1.15-.06-.1-.22-.16-.47-.29Z" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} width="22" height="22" {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} width="22" height="22" {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function ChevronDown(props: IconProps) {
  return (
    <svg {...base} width="14" height="14" {...props}>
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

/* -------- Feature icons used by the value-proposition section -------- */

export function FeatureIcon({ name }: { name: string }) {
  const common = { ...base, width: 22, height: 22 };
  switch (name) {
    case "sourcing":
      return (
        <svg {...common}>
          <circle cx="10.5" cy="10.5" r="6.5" />
          <path d="m15.5 15.5 4.5 4.5" />
          <path d="M8 10.5h5M10.5 8v5" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
          <path d="m4 12.5 8 4.2 8-4.2" />
          <path d="m4 16.8 8 4.2 8-4.2" />
        </svg>
      );
    case "bulk":
      return (
        <svg {...common}>
          <path d="M3 8.5 12 4l9 4.5v7L12 20l-9-4.5v-7Z" />
          <path d="M3 8.5 12 13l9-4.5M12 13v7" />
        </svg>
      );
    case "custom":
      return (
        <svg {...common}>
          <path d="M12 3.5 21 12l-9 8.5L3 12l9-8.5Z" />
          <path d="M12 8.2v7.6M8.2 12h7.6" />
        </svg>
      );
    case "document":
      return (
        <svg {...common}>
          <path d="M6 3.5h7.5L19 9v11.5H6a1.5 1.5 0 0 1-1.5-1.5V5A1.5 1.5 0 0 1 6 3.5Z" />
          <path d="M13.2 3.8V9H19" />
          <path d="M8.5 13h7M8.5 16.5h5" />
        </svg>
      );
    case "handshake":
    default:
      return (
        <svg {...common}>
          <path d="M3 10.5 7 7l3.5 2.5L12 8l1.5 1.5L17 7l4 3.5" />
          <path d="M21 10.5 15.5 17 12 14.5 8.5 17 3 10.5" />
        </svg>
      );
  }
}
