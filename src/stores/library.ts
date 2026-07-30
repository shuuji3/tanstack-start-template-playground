import { create } from "zustand";

interface LibraryState {
  selectedLibraryId: string | null;
  isLoading: boolean;
  error: string | null;
  setSelectedLibrary: (id: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useLibraryStore = create<LibraryState>((set) => ({
  selectedLibraryId: null,
  isLoading: false,
  error: null,
  setSelectedLibrary: (id) => set({ selectedLibraryId: id }),
  setLoading: (loading) => set({ isLoading: loading }),
  setError: (error) => set({ error }),
}));
