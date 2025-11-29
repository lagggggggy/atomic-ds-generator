import api from './api';
import { Brand, Theme, CreateBrandDto, CreateThemeDto } from '../types/brand';
import { DesignTokens, generateTokensFromBrand } from '@atomic/tokens';

export const brandService = {
    // Brands
    getAll: async (): Promise<Brand[]> => {
        const response = await api.get<Brand[]>('/brands');
        return response.data;
    },

    getById: async (id: string): Promise<Brand> => {
        const response = await api.get<Brand>(`/brands/${id}`);
        return response.data;
    },

    create: async (dto: CreateBrandDto): Promise<Brand> => {
        // Generate tokens from brand color
        const lightTokens = generateTokensFromBrand({
            brandColors: { primary: dto.primaryColor },
            mode: 'light',
        });

        const darkTokens = generateTokensFromBrand({
            brandColors: { primary: dto.primaryColor },
            mode: 'dark',
        });

        // Create brand
        const brand: Omit<Brand, 'id' | 'createdAt' | 'updatedAt'> = {
            name: dto.name,
            description: dto.description,
            activeThemeId: 'light',
        };

        const response = await api.post<Brand>('/brands', brand);
        const createdBrand = response.data;

        // Create light theme
        await api.post(`/brands/${createdBrand.id}/themes`, {
            id: 'light',
            brandId: createdBrand.id,
            name: 'Light Theme',
            mode: 'light',
            tokens: lightTokens,
        });

        // Create dark theme
        await api.post(`/brands/${createdBrand.id}/themes`, {
            id: 'dark',
            brandId: createdBrand.id,
            name: 'Dark Theme',
            mode: 'dark',
            tokens: darkTokens,
        });

        return createdBrand;
    },

    update: async (id: string, updates: Partial<Brand>): Promise<Brand> => {
        const response = await api.put<Brand>(`/brands/${id}`, updates);
        return response.data;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/brands/${id}`);
    },

    // Themes
    getThemes: async (brandId: string): Promise<Theme[]> => {
        const response = await api.get<Theme[]>(`/brands/${brandId}/themes`);
        return response.data;
    },

    getTheme: async (brandId: string, themeId: string): Promise<Theme> => {
        const response = await api.get<Theme>(`/brands/${brandId}/themes/${themeId}`);
        return response.data;
    },

    createTheme: async (brandId: string, dto: CreateThemeDto): Promise<Theme> => {
        const theme = {
            ...dto,
            brandId,
        };
        const response = await api.post<Theme>(`/brands/${brandId}/themes`, theme);
        return response.data;
    },

    updateTheme: async (brandId: string, themeId: string, updates: Partial<Theme>): Promise<Theme> => {
        const response = await api.put<Theme>(`/brands/${brandId}/themes/${themeId}`, updates);
        return response.data;
    },

    updateThemeTokens: async (brandId: string, themeId: string, tokens: DesignTokens): Promise<Theme> => {
        const response = await api.patch<Theme>(`/brands/${brandId}/themes/${themeId}`, { tokens });
        return response.data;
    },
};
