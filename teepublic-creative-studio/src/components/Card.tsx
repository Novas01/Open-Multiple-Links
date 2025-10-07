import { clsx } from "clsx";
import { ReactNode } from "react";

type CardProps = {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function Card({ title, action, children, className }: CardProps) {
  return (
    <section
      className={clsx(
        "rounded-xl border border-black/10 bg-white/90 shadow-sm shadow-black/5 backdrop-blur-sm",
        "transition hover:shadow-md",
        className,
      )}
    >
      <header className="flex items-center justify-between px-4 py-3 border-b border-black/5">
        <h2 className="text-sm font-semibold tracking-tight">{title}</h2>
        {action}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}
