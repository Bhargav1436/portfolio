import type { ReactNode } from "react";

export default function SectionShell({
  id,
  as: As = "section",
  children,
  cardClassName,
}: {
  id?: string;
  as?: "section" | "footer";
  children: ReactNode;
  cardClassName?: string;
}) {
  return (
    <As id={id} className="px-3 py-2.5 sm:px-6 sm:py-3.5">
      <div className="mx-auto max-w-[1440px]">
        <div
          className={`overflow-hidden rounded-[28px] bg-surface sm:rounded-[36px] ${cardClassName ?? ""}`}
        >
          {children}
        </div>
      </div>
    </As>
  );
}
