import type { ReactNode } from "react";

interface PageSectionProps {
  id: string;
  children: ReactNode;
}

export default function PageSection({ id, children }: PageSectionProps) {
  return (
    <section id={id} className="px-gutter overflow-clip">
      <div className="border-line py-band mx-auto max-w-270 border-t">
        {children}
      </div>
    </section>
  );
}
