"use client";

import { useMemo } from "react";
import { getRelatedTutorials } from "../utils/tutorials";

export function useRelatedTutorials(currentSlug: string) {
  return useMemo(() => getRelatedTutorials(currentSlug), [currentSlug]);
}
