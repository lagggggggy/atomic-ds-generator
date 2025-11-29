import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { ComponentType, GenerationStrategy } from '@atomic/core';

interface UIState {
    // State
    activeComponent: ComponentType;
    activeTab: 'preview' | 'code' | 'tokens' | 'dtcg';
    strategy: GenerationStrategy;
    isDarkPreview: boolean;
    sidebarOpen: boolean;

    // Actions
    setActiveComponent: (component: ComponentType) => void;
    setActiveTab: (tab: 'preview' | 'code' | 'tokens' | 'dtcg') => void;
    setStrategy: (strategy: GenerationStrategy) => void;
    toggleDarkPreview: () => void;
    toggleSidebar: () => void;
}

export const useUIStore = create<UIState>()(
    devtools(
        persist(
            (set) => ({
                // Initial state
                activeComponent: 'button',
                activeTab: 'preview',
                strategy: 'web-component',
                isDarkPreview: false,
                sidebarOpen: true,

                // Actions
                setActiveComponent: (component) => set({ activeComponent: component }),

                setActiveTab: (tab) => set({ activeTab: tab }),

                setStrategy: (strategy) => set({ strategy }),

                toggleDarkPreview: () => set((state) => ({ isDarkPreview: !state.isDarkPreview })),

                toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
            }),
            {
                name: 'ui-storage',
            }
        ),
        { name: 'UIStore' }
    )
);
