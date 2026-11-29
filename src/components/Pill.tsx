import Link from "next/link";
import { Arrow } from "./Mark";

type Variant = "primary" | "glass" | "dark" | "white";

const cls: Record<Variant, string> = {
  primary: "pill-primary",
  glass: "pill-glass",
  dark: "pill-dark",
  white: "pill-white",
};

export function Pill({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
}) {
  return (
    <Link href={href} className={`pill press ${cls[variant]}`}>
      {children}
      {variant !== "white" && (
        <span className="pill-dot">
          <Arrow className="size-4" />
        </span>
      )}
    </Link>
  );
}
