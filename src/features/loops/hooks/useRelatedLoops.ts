"use client";

import { useMemo } from "react";
import { getRelatedLoops } from "../utils/loops";

export function useRelatedLoops(currentSlug: string) {
  return useMemo(() => getRelatedLoops(currentSlug), [currentSlug]);
}
