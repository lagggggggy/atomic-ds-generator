import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { DesignTokens, exportToDTCG, importFromDTCG } from '@atomic/tokens';

interface TokenState {
    // State
    tokens: DesignTokens | null;

    // Actions
    setTokens: (tokens: DesignTokens) => void;
    updateToken: (path: string, value: any) => void;
    resetTokens: () => void;

    // DTCG
    exportToDTCG: () => Record<string, any> | null;
    importFromDTCG: (dtcg: Record<string, any>) => void;
}

export const useTokenStore = create<TokenState>()(
    devtools(
        (set, get) => ({
            // Initial state
            tokens: null,

            // Actions
            setTokens: (tokens) => set({ tokens }),

            updateToken: (path, value) => {
                const { tokens } = get();
                if (!tokens) return;

                const keys = path.split('.');
                const newTokens = { ...tokens };
                let current: any = newTokens;

                for (let i = 0; i < keys.length - 1; i++) {
                    if (!current[keys[i]]) {
                        current[keys[i]] = {};
                    }
                    current[keys[i]] = { ...current[keys[i]] };
                    current = current[keys[i]];
                }

                current[keys[keys.length - 1]] = value;
                set({ tokens: newTokens });
            },

            resetTokens: () => set({ tokens: null }),

            // DTCG
            exportToDTCG: () => {
                const { tokens } = get();
                if (!tokens) return null;
                return exportToDTCG(tokens, {
                    includeDescriptions: true,
                    useHexColors: true,
                });
            },

            importFromDTCG: (dtcg) => {
                const tokens = importFromDTCG(dtcg);
                set({ tokens: tokens as DesignTokens });
            },
        }),
        { name: 'TokenStore' }
    )
);
