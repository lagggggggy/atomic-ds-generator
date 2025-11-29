import { ComponentRegistry } from './ComponentRegistry';
import {
    buttonLitTemplate,
    buttonReactTemplate,
    buttonAngularTemplate
} from '../templates/atoms/button';
import {
    inputLitTemplate,
    inputReactTemplate,
    inputAngularTemplate
} from '../templates/atoms/input';
import {
    checkboxLitTemplate,
    checkboxReactTemplate,
    checkboxAngularTemplate
} from '../templates/atoms/checkbox';
import { radioLitTemplate, radioReactTemplate, radioAngularTemplate } from '../templates/atoms/radio';
import { toggleLitTemplate, toggleReactTemplate, toggleAngularTemplate } from '../templates/atoms/toggle';
import { labelLitTemplate, labelReactTemplate, labelAngularTemplate } from '../templates/atoms/label';
import { badgeLitTemplate, badgeReactTemplate, badgeAngularTemplate } from '../templates/atoms/badge';
import { spinnerLitTemplate, spinnerReactTemplate, spinnerAngularTemplate } from '../templates/atoms/spinner';
import { iconLitTemplate, iconReactTemplate, iconAngularTemplate } from '../templates/atoms/icon';
import { avatarLitTemplate, avatarReactTemplate, avatarAngularTemplate } from '../templates/atoms/avatar';
import { dividerLitTemplate, dividerReactTemplate, dividerAngularTemplate } from '../templates/atoms/divider';
import { linkLitTemplate, linkReactTemplate, linkAngularTemplate } from '../templates/atoms/link';
import { textLitTemplate, textReactTemplate, textAngularTemplate } from '../templates/atoms/text';

/**
 * Register all atom components
 * Atoms are the smallest building blocks (button, input, checkbox, etc.)
 */
export function registerAtoms(registry: ComponentRegistry): void {
    registry.register('button', {
        lit: buttonLitTemplate,
        react: buttonReactTemplate,
        angular: buttonAngularTemplate,
    });

    registry.register('input', {
        lit: inputLitTemplate,
        react: inputReactTemplate,
        angular: inputAngularTemplate,
    });

    registry.register('checkbox', {
        lit: checkboxLitTemplate,
        react: checkboxReactTemplate,
        angular: checkboxAngularTemplate,
    });

    registry.register('radio', {
        lit: radioLitTemplate,
        react: radioReactTemplate,
        angular: radioAngularTemplate,
    });

    registry.register('toggle', {
        lit: toggleLitTemplate,
        react: toggleReactTemplate,
        angular: toggleAngularTemplate,
    });

    registry.register('label', {
        lit: labelLitTemplate,
        react: labelReactTemplate,
        angular: labelAngularTemplate,
    });

    registry.register('badge', {
        lit: badgeLitTemplate,
        react: badgeReactTemplate,
        angular: badgeAngularTemplate,
    });

    registry.register('spinner', {
        lit: spinnerLitTemplate,
        react: spinnerReactTemplate,
        angular: spinnerAngularTemplate,
    });

    registry.register('icon', {
        lit: iconLitTemplate,
        react: iconReactTemplate,
        angular: iconAngularTemplate,
    });

    registry.register('avatar', {
        lit: avatarLitTemplate,
        react: avatarReactTemplate,
        angular: avatarAngularTemplate,
    });

    registry.register('divider', {
        lit: dividerLitTemplate,
        react: dividerReactTemplate,
        angular: dividerAngularTemplate,
    });

    registry.register('link', {
        lit: linkLitTemplate,
        react: linkReactTemplate,
        angular: linkAngularTemplate,
    });

    registry.register('text', {
        lit: textLitTemplate,
        react: textReactTemplate,
        angular: textAngularTemplate,
    });
}
