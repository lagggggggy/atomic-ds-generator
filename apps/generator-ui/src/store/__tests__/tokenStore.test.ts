import { describe, it, expect, beforeEach } from 'vitest';
import { useTokenStore } from '../tokenStore';
import { defaultTokens } from '@atomic/tokens';

describe('TokenStore', () => {
    beforeEach(() => {
        useTokenStore.setState({ tokens: null });
    });

    describe('Token Management', () => {
        it('should initialize with null tokens', () => {
            const { tokens } = useTokenStore.getState();
            expect(tokens).toBeNull();
        });

        it('should set tokens', () => {
            useTokenStore.getState().setTokens(defaultTokens);
            const { tokens } = useTokenStore.getState();

            expect(tokens).toEqual(defaultTokens);
        });

        it('should update token by path', () => {
            useTokenStore.getState().setTokens(defaultTokens);
            useTokenStore.getState().updateToken('colors.primary.500', '#ff0000');

            const { tokens } = useTokenStore.getState();
            expect(tokens?.colors.primary[500]).toBe('#ff0000');
        });

        it('should reset tokens', () => {
            useTokenStore.getState().setTokens(defaultTokens);
            useTokenStore.getState().resetTokens();

            const { tokens } = useTokenStore.getState();
            expect(tokens).toBeNull();
        });
    });

    describe('DTCG Export/Import', () => {
        it('should export to DTCG format', () => {
            useTokenStore.getState().setTokens(defaultTokens);
            const dtcg = useTokenStore.getState().exportToDTCG();

            expect(dtcg).toBeDefined();
            expect(dtcg).toHaveProperty('colors');
            expect(dtcg?.colors).toHaveProperty('primary');
        });

        it('should return null when exporting with no tokens', () => {
            const dtcg = useTokenStore.getState().exportToDTCG();
            expect(dtcg).toBeNull();
        });

        it('should import from DTCG format', () => {
            const dtcg = {
                colors: {
                    primary: {
                        '500': {
                            $value: '#3b82f6',
                            $type: 'color',
                        },
                    },
                },
            };

            useTokenStore.getState().importFromDTCG(dtcg);
            const { tokens } = useTokenStore.getState();

            expect(tokens).toBeDefined();
            expect(tokens?.colors).toBeDefined();
        });
    });
});
