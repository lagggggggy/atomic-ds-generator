import { describe, it, expect, beforeEach } from 'vitest';
import { useUIStore } from '../uiStore';

describe('UIStore', () => {
    beforeEach(() => {
        useUIStore.setState({
            activeComponent: 'button',
            activeTab: 'preview',
            strategy: 'web-component',
            isDarkPreview: false,
            sidebarOpen: true,
        });
    });

    describe('Component Selection', () => {
        it('should initialize with button component', () => {
            const { activeComponent } = useUIStore.getState();
            expect(activeComponent).toBe('button');
        });

        it('should set active component', () => {
            useUIStore.getState().setActiveComponent('input');
            const { activeComponent } = useUIStore.getState();

            expect(activeComponent).toBe('input');
        });
    });

    describe('Tab Management', () => {
        it('should initialize with preview tab', () => {
            const { activeTab } = useUIStore.getState();
            expect(activeTab).toBe('preview');
        });

        it('should set active tab', () => {
            useUIStore.getState().setActiveTab('code');
            const { activeTab } = useUIStore.getState();

            expect(activeTab).toBe('code');
        });
    });

    describe('Strategy Selection', () => {
        it('should initialize with web-component strategy', () => {
            const { strategy } = useUIStore.getState();
            expect(strategy).toBe('web-component');
        });

        it('should set strategy', () => {
            useUIStore.getState().setStrategy('native-react');
            const { strategy } = useUIStore.getState();

            expect(strategy).toBe('native-react');
        });
    });

    describe('Dark Preview Toggle', () => {
        it('should initialize with light preview', () => {
            const { isDarkPreview } = useUIStore.getState();
            expect(isDarkPreview).toBe(false);
        });

        it('should toggle dark preview', () => {
            useUIStore.getState().toggleDarkPreview();
            const { isDarkPreview } = useUIStore.getState();

            expect(isDarkPreview).toBe(true);
        });

        it('should toggle back to light preview', () => {
            useUIStore.getState().toggleDarkPreview();
            useUIStore.getState().toggleDarkPreview();
            const { isDarkPreview } = useUIStore.getState();

            expect(isDarkPreview).toBe(false);
        });
    });

    describe('Sidebar Toggle', () => {
        it('should initialize with sidebar open', () => {
            const { sidebarOpen } = useUIStore.getState();
            expect(sidebarOpen).toBe(true);
        });

        it('should toggle sidebar', () => {
            useUIStore.getState().toggleSidebar();
            const { sidebarOpen } = useUIStore.getState();

            expect(sidebarOpen).toBe(false);
        });
    });
});
