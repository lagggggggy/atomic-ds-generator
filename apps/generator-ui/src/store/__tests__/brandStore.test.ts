import { describe, it, expect, beforeEach } from 'vitest';
import { useBrandStore } from '../brandStore';
import { Brand } from '../../types/brand';

describe('BrandStore', () => {
    beforeEach(() => {
        // Reset store before each test
        useBrandStore.setState({
            brands: [],
            activeBrandId: null,
            activeThemeId: 'light',
            themes: [],
        });
    });

    describe('Brand Management', () => {
        it('should initialize with empty brands', () => {
            const { brands } = useBrandStore.getState();
            expect(brands).toEqual([]);
        });

        it('should set brands', () => {
            const mockBrands: Brand[] = [
                {
                    id: '1',
                    name: 'Test Brand',
                    activeThemeId: 'light',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                },
            ];

            useBrandStore.getState().setBrands(mockBrands);
            const { brands } = useBrandStore.getState();

            expect(brands).toEqual(mockBrands);
            expect(brands).toHaveLength(1);
        });

        it('should add a brand', () => {
            const newBrand: Brand = {
                id: '1',
                name: 'New Brand',
                activeThemeId: 'light',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            useBrandStore.getState().addBrand(newBrand);
            const { brands } = useBrandStore.getState();

            expect(brands).toHaveLength(1);
            expect(brands[0]).toEqual(newBrand);
        });

        it('should update a brand', () => {
            const brand: Brand = {
                id: '1',
                name: 'Original Name',
                activeThemeId: 'light',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            useBrandStore.getState().addBrand(brand);
            useBrandStore.getState().updateBrand('1', { name: 'Updated Name' });

            const { brands } = useBrandStore.getState();
            expect(brands[0].name).toBe('Updated Name');
        });

        it('should remove a brand', () => {
            const brand: Brand = {
                id: '1',
                name: 'Test Brand',
                activeThemeId: 'light',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            useBrandStore.getState().addBrand(brand);
            useBrandStore.getState().removeBrand('1');

            const { brands } = useBrandStore.getState();
            expect(brands).toHaveLength(0);
        });
    });

    describe('Active Brand', () => {
        it('should set active brand', () => {
            useBrandStore.getState().setActiveBrand('test-id');
            const { activeBrandId } = useBrandStore.getState();

            expect(activeBrandId).toBe('test-id');
        });

        it('should get active brand', () => {
            const brand: Brand = {
                id: '1',
                name: 'Test Brand',
                activeThemeId: 'light',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            useBrandStore.getState().addBrand(brand);
            useBrandStore.getState().setActiveBrand('1');

            const activeBrand = useBrandStore.getState().getActiveBrand();
            expect(activeBrand).toEqual(brand);
        });

        it('should return undefined when no active brand', () => {
            const activeBrand = useBrandStore.getState().getActiveBrand();
            expect(activeBrand).toBeUndefined();
        });

        it('should clear active brand when deleted', () => {
            const brand: Brand = {
                id: '1',
                name: 'Test Brand',
                activeThemeId: 'light',
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            };

            useBrandStore.getState().addBrand(brand);
            useBrandStore.getState().setActiveBrand('1');
            useBrandStore.getState().removeBrand('1');

            const { activeBrandId } = useBrandStore.getState();
            expect(activeBrandId).toBeNull();
        });
    });

    describe('Theme Management', () => {
        it('should set active theme', () => {
            useBrandStore.getState().setActiveTheme('dark');
            const { activeThemeId } = useBrandStore.getState();

            expect(activeThemeId).toBe('dark');
        });

        it('should initialize with light theme', () => {
            const { activeThemeId } = useBrandStore.getState();
            expect(activeThemeId).toBe('light');
        });
    });
});
