import { ComponentType, GenerationStrategy, DesignTokens, GeneratedFile } from '../types';

type TemplateFunction = (tokens: DesignTokens) => GeneratedFile[];

/**
 * Component Registry - Manages component templates by framework strategy
 * 
 * This registry pattern allows for:
 * - Lazy loading of templates
 * - Clear separation by atomic design level
 * - Easy addition of new components
 * - Type-safe component lookup
 */
export class ComponentRegistry {
    private litRegistry = new Map<ComponentType, TemplateFunction>();
    private reactRegistry = new Map<ComponentType, TemplateFunction>();
    private angularRegistry = new Map<ComponentType, TemplateFunction>();

    /**
     * Register a component with templates for all three frameworks
     */
    register(
        component: ComponentType,
        templates: {
            lit: TemplateFunction;
            react: TemplateFunction;
            angular: TemplateFunction;
        }
    ): void {
        this.litRegistry.set(component, templates.lit);
        this.reactRegistry.set(component, templates.react);
        this.angularRegistry.set(component, templates.angular);
    }

    /**
     * Get template function for a specific component and strategy
     */
    getTemplate(
        component: ComponentType,
        strategy: GenerationStrategy
    ): TemplateFunction | undefined {
        switch (strategy) {
            case 'web-component':
                return this.litRegistry.get(component);
            case 'native-react':
                return this.reactRegistry.get(component);
            case 'native-angular':
                return this.angularRegistry.get(component);
            default:
                return undefined;
        }
    }

    /**
     * Check if a component is registered
     */
    hasComponent(component: ComponentType): boolean {
        return this.litRegistry.has(component);
    }

    /**
     * Get all registered component IDs
     */
    getComponents(): ComponentType[] {
        return Array.from(this.litRegistry.keys());
    }

    /**
     * Get components by level (for future filtering)
     */
    getComponentsByLevel(level: 'atom' | 'molecule' | 'organism'): ComponentType[] {
        // TODO: Implement when component metadata is added
        return this.getComponents();
    }
}
