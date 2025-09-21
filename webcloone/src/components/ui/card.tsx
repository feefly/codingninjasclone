import type { PropsWithChildren, ReactNode } from "react";

export function Card({ children }: PropsWithChildren) {
  return <div className="rounded-lg border p-4 bg-white">{children}</div>;
}

export function CardHeader({ children }: PropsWithChildren) {
  return <div className="mb-2 font-medium">{children}</div>;
}

export function CardFooter({ children }: PropsWithChildren) {
  return <div className="mt-2 flex items-center justify-between">{children}</div>;
}


