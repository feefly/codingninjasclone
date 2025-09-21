import type { PropsWithChildren, ReactNode } from "react";

export function Accordion({ children }: PropsWithChildren) {
  return <div className="divide-y rounded-md border">{children}</div>;
}

export function AccordionItem({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <details className="p-4 group">
      <summary className="cursor-pointer text-sm font-medium list-none">
        {title}
      </summary>
      <div className="mt-3 text-sm text-black/80">{children}</div>
    </details>
  );
}


