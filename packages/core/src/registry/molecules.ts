import { ComponentRegistry } from './ComponentRegistry';
import {
    checkboxGroupLitTemplate,
    checkboxGroupReactTemplate,
    checkboxGroupAngularTemplate
} from '../templates/molecules/checkbox-group';
import {
    radioGroupLitTemplate,
    radioGroupReactTemplate,
    radioGroupAngularTemplate,
} from '../templates/molecules/radio-group';

/**
 * Register all molecule components
 * Molecules are combinations of atoms (checkbox-group, form-field, etc.)
 */
export function registerMolecules(registry: ComponentRegistry): void {
    registry.register('checkbox-group', {
        lit: checkboxGroupLitTemplate,
        react: checkboxGroupReactTemplate,
        angular: checkboxGroupAngularTemplate,
    });

    registry.register('radio-group', {
        lit: radioGroupLitTemplate,
        react: radioGroupReactTemplate,
        angular: radioGroupAngularTemplate,
    });
}
