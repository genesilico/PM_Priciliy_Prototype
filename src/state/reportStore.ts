"use client";

import { create } from "zustand";

interface ReportState {
  reportGenerated: boolean;
  generate: () => void;
  reset: () => void;
}

export const useReportStore = create<ReportState>((set) => ({
  reportGenerated: false,
  generate: () => set({ reportGenerated: true }),
  reset: () => set({ reportGenerated: false }),
}));
