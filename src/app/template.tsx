// Fades each page in and out as the visitor moves between the main sections of the site.
import { ViewTransition, type ReactNode } from "react";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <main id="content" className="flex-1">
        {children}
      </main>
    </ViewTransition>
  );
}
