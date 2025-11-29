import { DesignTokens } from '@atomic/tokens';

// Brand Types
export interface Brand {
    id: string;
    name: string;
    description?: string;
    activeThemeId: string;
    createdAt: string;
    updatedAt: string;
}

export interface Theme {
    id: string;
    brandId: string;
    name: string;
    mode: 'light' | 'dark';
    tokens: DesignTokens;
}

export interface CreateBrandDto {
    name: string;
    description?: string;
    primaryColor: string;
}

export interface CreateThemeDto {
    name: string;
    mode: 'light' | 'dark';
    tokens: DesignTokens;
}
