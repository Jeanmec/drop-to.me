import type { ReactNode } from "react";
import Icon from "@/components/Icons/Icon";

interface QuestionItemProps {
  title: string;
  isInitiallyOpen?: boolean;
  children: ReactNode;
}

export default function QuestionItem({
  title,
  isInitiallyOpen = false,
  children,
}: QuestionItemProps) {
  return (
    <details name="questions" open={isInitiallyOpen} className="group">
      <summary className="max-md:text-lead flex min-h-16.5 cursor-pointer list-none items-center justify-between gap-3.5 py-3 text-lg leading-snug font-semibold marker:hidden">
        {title}
        <Icon.chevronDown className="text-muted size-5 shrink-0 transition-transform group-open:rotate-180" />
      </summary>
      <div className="text-body text-lead grid max-w-2xl gap-3 pb-6.5 leading-relaxed text-pretty max-md:text-base">
        {children}
      </div>
    </details>
  );
}
