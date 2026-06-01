import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  children,
  centered = false
}: {
  eyebrow: string;
  title: string;
  children?: ReactNode;
  centered?: boolean;
}) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className="mb-4 text-[0.72rem] font-black uppercase tracking-[0.3em] text-linen">
        {eyebrow}
      </p>
      <h2 className="text-balance text-3xl font-black leading-tight tracking-tight text-ink sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {children ? (
        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
          {children}
        </p>
      ) : null}
    </div>
  );
}
