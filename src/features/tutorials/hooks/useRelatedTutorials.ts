"use client";

import { useMemo } from "react";
import { getRelatedTutorials } from "../utils/tutorials";

export function useRelatedTutorials(currentId: string) {
  return useMemo(() => getRelatedTutorials(currentId), [currentId]);
}
