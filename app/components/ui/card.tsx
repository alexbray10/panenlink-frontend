import type { HTMLAttributes, ReactNode } from "react";

export function Card({
  className = "",
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`rounded-3xl border border-slate-200/70 bg-white/75 shadow-[0_18px_60px_-28px_rgba(15,23,42,0.35)] backdrop-blur ${className}`}
      {...props}
    />
  );
}

export function CardHeader({
  className = "",
  children,
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={`mb-4 ${className}`}>{children}</div>;
}

export function CardTitle({
  className = "",
  children,
}: HTMLAttributes<HTMLHeadingElement>) {
  return <h2 className={`text-lg font-semibold text-slate-950 ${className}`}>{children}</h2>;
}

export function CardDescription({
  className = "",
  children,
}: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={`text-sm text-slate-500 ${className}`}>{children}</p>;
}

export function CardContent({
  className = "",
  children,
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={className}>{children}</div>;
}