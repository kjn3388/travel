"use client";

import type { ReactNode } from "react";
import { TravelProvider } from "@/context/travel-context";

export function Providers({ children }: { children: ReactNode }) {
  return <TravelProvider>{children}</TravelProvider>;
}
