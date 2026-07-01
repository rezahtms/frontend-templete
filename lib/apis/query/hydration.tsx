"use client";

import { HydrationBoundary, type DehydratedState } from "@tanstack/react-query";

import type { PropsWithChildren } from "react";

interface Props extends PropsWithChildren {
  state: DehydratedState;
}

export function Hydration({ children, state }: Props) {
  return <HydrationBoundary state={state}>{children}</HydrationBoundary>;
}
