// app/agency/page.tsx
import { Suspense } from "react";
import type { ReactElement } from "react";
import Home from "./Services";

export default function TwselPage(): ReactElement {
  return (
    <Suspense fallback={null}>
      <Home />
    </Suspense>
  );
}