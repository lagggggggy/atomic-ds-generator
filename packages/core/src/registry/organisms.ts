import { ComponentRegistry } from './ComponentRegistry';
import {
    cardLitTemplate,
    cardReactTemplate,
    cardAngularTemplate,
} from '../templates/organisms/card';

/**
 * Register all organism components
 * Organisms are complex components (modal, navbar, table, etc.)
 */
export function registerOrganisms(registry: ComponentRegistry): void {
    registry.register('card', {
        lit: cardLitTemplate,
        react: cardReactTemplate,
        angular: cardAngularTemplate,
    });
}
