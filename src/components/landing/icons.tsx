type IconProps = { size?: number; color?: string; strokeWidth?: number; className?: string };

function base({ size = 24, color = "currentColor", strokeWidth = 2.4 }: IconProps) {
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
}

export function ArrowRightIcon(props: IconProps) {
  return (
    <svg {...base(props)} className={props.className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <svg {...base(props)} className={props.className}>
      <path d="M5 12l5 5 9-10" />
    </svg>
  );
}

export function SwapIcon(props: IconProps) {
  return (
    <svg {...base(props)} className={props.className}>
      <path d="M7 7h10M7 7l3-3M7 7l3 3" />
      <path d="M17 17H7m10 0-3-3m3 3-3 3" />
    </svg>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })} className={props.className}>
      <path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z" />
      <path d="M9 12l2 2 4-4" />
    </svg>
  );
}

export function LockIcon(props: IconProps) {
  return (
    <svg {...base({ strokeWidth: 2.2, ...props })} className={props.className}>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V8a4 4 0 0 1 8 0v3" />
    </svg>
  );
}
