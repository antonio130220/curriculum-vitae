export function Motif({ name }) {
  const common = {
    viewBox: "0 0 72 72",
    fill: "none",
    "aria-hidden": "true",
    className: "motif",
  };

  switch (name) {
    case "profile":
      return (
        <svg {...common}>
          <rect x="8" y="8" width="56" height="56" rx="18" stroke="currentColor" strokeWidth="1.6" />
          <path d="M24 48 L36 22 L48 48" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <path className="accent" d="M28.5 39 H43.5" strokeWidth="2" />
        </svg>
      );
    case "education":
      return (
        <svg {...common}>
          <path d="M14 28 L36 16 L58 28 L36 40 Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M22 32 V46 C22 50 50 50 50 46 V32" stroke="currentColor" strokeWidth="1.6" />
          <path className="accent" d="M58 28 V44" strokeWidth="1.8" />
          <circle className="accent-fill" cx="58" cy="47" r="2.2" />
        </svg>
      );
    case "tutoring":
      return (
        <svg {...common}>
          <path d="M16 50 C22 50 22 22 36 22 C50 22 50 50 56 50" stroke="currentColor" strokeWidth="1.6" />
          <path className="accent" d="M18 36 H28 L31 30 L36 42 L41 30 L44 36 H54" strokeWidth="1.7" strokeLinejoin="round" />
          <circle cx="36" cy="22" r="2.4" fill="currentColor" />
        </svg>
      );
    case "ai":
      return (
        <svg {...common}>
          <rect x="12" y="16" width="48" height="40" rx="8" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 28 H34" stroke="currentColor" strokeWidth="1.6" />
          <path d="M20 36 H30" stroke="currentColor" strokeWidth="1.6" />
          <circle className="accent" cx="46" cy="32" r="3" strokeWidth="1.6" />
          <circle cx="52" cy="44" r="3" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="40" cy="44" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path className="accent" d="M46 35 V41 M43 44 H49" strokeWidth="1.4" />
        </svg>
      );
    case "hobbies":
      return (
        <svg {...common}>
          <rect x="14" y="18" width="22" height="22" rx="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18 18 V14 M25 18 V14 M32 18 V14 M18 40 V44 M25 40 V44 M32 40 V44 M14 23 H10 M14 30 H10 M14 36 H10 M36 23 H40 M36 30 H40 M36 36 H40" stroke="currentColor" strokeWidth="1.3" />
          <path className="accent" d="M48 20 V34 H58" strokeWidth="1.8" />
          <path d="M46 48 H62 M48 44 V52 M60 44 V52" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      );
    case "skills":
      return (
        <svg {...common}>
          <path d="M16 22 H56 M16 36 H56 M16 50 H56" stroke="currentColor" strokeWidth="1.6" />
          <rect className="accent-fill" x="20" y="18" width="8" height="8" />
          <rect x="34" y="32" width="8" height="8" stroke="currentColor" strokeWidth="1.5" />
          <rect x="46" y="46" width="8" height="8" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case "contact":
      return (
        <svg {...common}>
          <path d="M22 46 C22 30 50 30 50 46" stroke="currentColor" strokeWidth="1.6" />
          <path d="M16 50 C16 24 56 24 56 50" stroke="currentColor" strokeWidth="1.6" />
          <circle className="accent-fill" cx="36" cy="50" r="3.2" />
        </svg>
      );
    default:
      return null;
  }
}

export function CircuitAccent() {
  return (
    <svg className="hero-circuit" viewBox="0 0 240 180" fill="none" aria-hidden="true">
      <path d="M18 28 H78 V72 H132 V28 H198" stroke="currentColor" strokeWidth="1.2" />
      <path d="M42 72 V118 H108 V154" stroke="currentColor" strokeWidth="1.2" />
      <path d="M132 72 V118 H198 V72" stroke="currentColor" strokeWidth="1.2" />
      <path d="M78 28 V12" stroke="currentColor" strokeWidth="1.2" />
      <path d="M198 118 V154 H156" stroke="currentColor" strokeWidth="1.2" />
      <circle cx="78" cy="28" r="3" fill="currentColor" />
      <circle cx="132" cy="72" r="3" fill="currentColor" />
      <circle cx="198" cy="28" r="3" fill="currentColor" />
      <circle cx="108" cy="118" r="3" fill="currentColor" />
      <circle cx="198" cy="118" r="3" fill="currentColor" />
      <rect x="150" y="96" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  );
}

function Icon({ children }) {
  return (
    <svg className="ui-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      {children}
    </svg>
  );
}

export function MailIcon() {
  return (
    <Icon>
      <rect x="2.5" y="4.5" width="15" height="11" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path d="M3.4 6.2 L10 11 L16.6 6.2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    </Icon>
  );
}

export function PhoneIcon() {
  return (
    <Icon>
      <path
        d="M7.1 3.8 C6.4 3.8 5.8 4.4 5.9 5.1 C6.4 10.4 9.6 13.6 14.9 14.1 C15.6 14.2 16.2 13.6 16.2 12.9 V11.2 L13.6 10.3 L12.6 11.6 C11.2 10.9 9.1 8.8 8.4 7.4 L9.7 6.4 L8.8 3.8 Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </Icon>
  );
}

export function XIcon() {
  return (
    <Icon>
      <path d="M4.6 4.6 L15.4 15.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      <path d="M15.4 4.6 L4.6 15.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </Icon>
  );
}

export function PinIcon() {
  return (
    <Icon>
      <path d="M10 17.2 C10 17.2 4.8 12.4 4.8 8.4 A5.2 5.2 0 0 1 15.2 8.4 C15.2 12.4 10 17.2 10 17.2 Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="10" cy="8.4" r="1.7" stroke="currentColor" strokeWidth="1.4" />
    </Icon>
  );
}

export function PrinterIcon() {
  return (
    <svg className="print-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M6 7.2 V3.8 H14 V7.2" stroke="currentColor" strokeWidth="1.4" />
      <rect x="3.2" y="7.2" width="13.6" height="6.4" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M6 11.4 H14 V16.4 H6 Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="14.4" cy="9.6" r="0.7" fill="currentColor" />
    </svg>
  );
}
