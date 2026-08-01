import { create } from "zustand";
import type { CalilLibrary } from "../types/calil";

interface LibraryState {
  libraries: CalilLibrary[];
  selectedLibrary: CalilLibrary | null;
  isLoading: boolean;
  error: string | null;
  setLibraries: (libraries: CalilLibrary[]) => void;
  setSelectedLibrary: (library: CalilLibrary | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useLibraryStore = create<LibraryState>((set) => ({
  libraries: [],
  selectedLibrary: null,
  isLoading: false,
  error: null,
  setLibraries: (libraries) => set({ libraries }),
  setSelectedLibrary: (library) => set({ selectedLibrary: library }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
