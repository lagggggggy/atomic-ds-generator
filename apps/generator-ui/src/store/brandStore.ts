import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Brand, Theme } from '../types/brand';

interface BrandState {
    // State
    brands: Brand[];
    activeBrandId: string | null;
    activeThemeId: string | null;
    themes: Theme[];

    // Actions
    setBrands: (brands: Brand[]) => void;
    setActiveBrand: (id: string | null) => void;
    setActiveTheme: (id: string | null) => void;
    setThemes: (themes: Theme[]) => void;
    addBrand: (brand: Brand) => void;
    updateBrand: (id: string, updates: Partial<Brand>) => void;
    removeBrand: (id: string) => void;

    // Computed
    getActiveBrand: () => Brand | undefined;
    getActiveTheme: () => Theme | undefined;
}

export const useBrandStore = create<BrandState>()(
    devtools(
        persist(
            (set, get) => ({
                // Initial state
                brands: [],
                activeBrandId: null,
                activeThemeId: 'light',
                themes: [],

                // Actions
                setBrands: (brands) => set({ brands }),

                setActiveBrand: (id) => set({ activeBrandId: id }),

                setActiveTheme: (id) => set({ activeThemeId: id }),

                setThemes: (themes) => set({ themes }),

                addBrand: (brand) =>
                    set((state) => ({
                        brands: [...state.brands, brand],
                    })),

                updateBrand: (id, updates) =>
                    set((state) => ({
                        brands: state.brands.map((b) =>
                            b.id === id ? { ...b, ...updates } : b
                        ),
                    })),

                removeBrand: (id) =>
                    set((state) => ({
                        brands: state.brands.filter((b) => b.id !== id),
                        activeBrandId: state.activeBrandId === id ? null : state.activeBrandId,
                    })),

                // Computed
                getActiveBrand: () => {
                    const { brands, activeBrandId } = get();
                    return brands.find((b) => b.id === activeBrandId);
                },

                getActiveTheme: () => {
                    const { themes, activeThemeId } = get();
                    return themes.find((t) => t.id === activeThemeId);
                },
            }),
            {
                name: 'brand-storage',
                partialize: (state) => ({
                    activeBrandId: state.activeBrandId,
                    activeThemeId: state.activeThemeId,
                }),
            }
        ),
        { name: 'BrandStore' }
    )
);
