import Link from "next/link";
import { Arrow } from "./Mark";

export function Pill({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "glass" | "plain";
}) {
  const cls = `pill press ${variant === "primary" ? "pill-primary" : "pill-glass"} ${variant === "plain" ? "pill-plain" : ""}`;
  return (
    <Link href={href} className={cls}>
      {children}
      {variant !== "plain" && (
        <span className="pill-dot">
          <Arrow className="size-4" />
        </span>
      )}
    </Link>
  );
}
