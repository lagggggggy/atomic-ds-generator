import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { brandService } from '../services/brandService';
import { CreateBrandDto, CreateThemeDto } from '../types/brand';
import { useBrandStore } from '../store';
import { DesignTokens } from '@atomic/tokens';

// Query Keys
export const brandKeys = {
    all: ['brands'] as const,
    detail: (id: string) => ['brands', id] as const,
    themes: (brandId: string) => ['brands', brandId, 'themes'] as const,
    theme: (brandId: string, themeId: string) => ['brands', brandId, 'themes', themeId] as const,
};

// Brands
export function useBrands() {
    const setBrands = useBrandStore((state) => state.setBrands);

    return useQuery({
        queryKey: brandKeys.all,
        queryFn: async () => {
            const brands = await brandService.getAll();
            setBrands(brands);
            return brands;
        },
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
}

export function useBrand(id: string | null) {
    return useQuery({
        queryKey: brandKeys.detail(id!),
        queryFn: () => brandService.getById(id!),
        enabled: !!id,
    });
}

export function useCreateBrand() {
    const queryClient = useQueryClient();
    const addBrand = useBrandStore((state) => state.addBrand);

    return useMutation({
        mutationFn: (dto: CreateBrandDto) => brandService.create(dto),
        onSuccess: (brand) => {
            queryClient.invalidateQueries({ queryKey: brandKeys.all });
            addBrand(brand);
        },
    });
}

export function useUpdateBrand() {
    const queryClient = useQueryClient();
    const updateBrand = useBrandStore((state) => state.updateBrand);

    return useMutation({
        mutationFn: ({ id, updates }: { id: string; updates: Partial<any> }) =>
            brandService.update(id, updates),
        onSuccess: (brand) => {
            queryClient.invalidateQueries({ queryKey: brandKeys.all });
            queryClient.invalidateQueries({ queryKey: brandKeys.detail(brand.id) });
            updateBrand(brand.id, brand);
        },
    });
}

export function useDeleteBrand() {
    const queryClient = useQueryClient();
    const removeBrand = useBrandStore((state) => state.removeBrand);

    return useMutation({
        mutationFn: (id: string) => brandService.delete(id),
        onSuccess: (_, id) => {
            queryClient.invalidateQueries({ queryKey: brandKeys.all });
            removeBrand(id);
        },
    });
}

// Themes
export function useThemes(brandId: string | null) {
    const setThemes = useBrandStore((state) => state.setThemes);

    return useQuery({
        queryKey: brandKeys.themes(brandId!),
        queryFn: async () => {
            const themes = await brandService.getThemes(brandId!);
            setThemes(themes);
            return themes;
        },
        enabled: !!brandId,
        staleTime: 5 * 60 * 1000,
    });
}

export function useTheme(brandId: string | null, themeId: string | null) {
    return useQuery({
        queryKey: brandKeys.theme(brandId!, themeId!),
        queryFn: () => brandService.getTheme(brandId!, themeId!),
        enabled: !!brandId && !!themeId,
    });
}

export function useUpdateThemeTokens() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            brandId,
            themeId,
            tokens
        }: {
            brandId: string;
            themeId: string;
            tokens: DesignTokens;
        }) => brandService.updateThemeTokens(brandId, themeId, tokens),
        onSuccess: (_, { brandId, themeId }) => {
            queryClient.invalidateQueries({ queryKey: brandKeys.themes(brandId) });
            queryClient.invalidateQueries({ queryKey: brandKeys.theme(brandId, themeId) });
        },
    });
}
