import { DesignTokens, ComponentType, GeneratedFile, GenerationStrategy } from './types';
import { buttonLitTemplate, buttonReactTemplate, buttonAngularTemplate } from './templates/atoms/button';
import { inputLitTemplate, inputReactTemplate, inputAngularTemplate } from './templates/atoms/input';
import { checkboxLitTemplate, checkboxReactTemplate, checkboxAngularTemplate } from './templates/atoms/checkbox';
import { radioLitTemplate, radioReactTemplate, radioAngularTemplate } from './templates/atoms/radio';
import { toggleLitTemplate, toggleReactTemplate, toggleAngularTemplate } from './templates/atoms/toggle';
import { labelLitTemplate, labelReactTemplate, labelAngularTemplate } from './templates/atoms/label';
import { badgeLitTemplate, badgeReactTemplate, badgeAngularTemplate } from './templates/atoms/badge';
import { spinnerLitTemplate, spinnerReactTemplate, spinnerAngularTemplate } from './templates/atoms/spinner';
import { iconLitTemplate, iconReactTemplate, iconAngularTemplate } from './templates/atoms/icon';
import { avatarLitTemplate, avatarReactTemplate, avatarAngularTemplate } from './templates/atoms/avatar';
import { dividerLitTemplate, dividerReactTemplate, dividerAngularTemplate } from './templates/atoms/divider';
import { linkLitTemplate, linkReactTemplate, linkAngularTemplate } from './templates/atoms/link';
import { textLitTemplate, textReactTemplate, textAngularTemplate } from './templates/atoms/text';
import { checkboxGroupLitTemplate, checkboxGroupReactTemplate, checkboxGroupAngularTemplate } from './templates/molecules/checkbox-group';
import { radioGroupLitTemplate, radioGroupReactTemplate, radioGroupAngularTemplate } from './templates/molecules/radio-group';
import { cardLitTemplate, cardReactTemplate, cardAngularTemplate } from './templates/organisms/card';

// Lit (Web Component) Templates
const litTemplates: Partial<Record<ComponentType, (tokens: DesignTokens) => GeneratedFile[]>> = {
  button: buttonLitTemplate,
  input: inputLitTemplate,
  checkbox: checkboxLitTemplate,
  'checkbox-group': checkboxGroupLitTemplate,
  radio: radioLitTemplate,
  toggle: toggleLitTemplate,
  label: labelLitTemplate,
  badge: badgeLitTemplate,
  spinner: spinnerLitTemplate,
  icon: iconLitTemplate,
  avatar: avatarLitTemplate,
  divider: dividerLitTemplate,
  link: linkLitTemplate,
  text: textLitTemplate,
  'radio-group': radioGroupLitTemplate,
  card: cardLitTemplate,
};

// Native React Templates
const nativeReactTemplates: Partial<Record<ComponentType, (tokens: DesignTokens) => GeneratedFile[]>> = {
  button: buttonReactTemplate,
  input: inputReactTemplate,
  checkbox: checkboxReactTemplate,
  'checkbox-group': checkboxGroupReactTemplate,
  radio: radioReactTemplate,
  toggle: toggleReactTemplate,
  label: labelReactTemplate,
  badge: badgeReactTemplate,
  spinner: spinnerReactTemplate,
  icon: iconReactTemplate,
  avatar: avatarReactTemplate,
  divider: dividerReactTemplate,
  link: linkReactTemplate,
  text: textReactTemplate,
  'radio-group': radioGroupReactTemplate,
  card: cardReactTemplate,
};

// Native Angular Templates
const nativeAngularTemplates: Partial<Record<ComponentType, (tokens: DesignTokens) => GeneratedFile[]>> = {
  button: buttonAngularTemplate,
  input: inputAngularTemplate,
  checkbox: checkboxAngularTemplate,
  'checkbox-group': checkboxGroupAngularTemplate,
  radio: radioAngularTemplate,
  toggle: toggleAngularTemplate,
  label: labelAngularTemplate,
  badge: badgeAngularTemplate,
  spinner: spinnerAngularTemplate,
  icon: iconAngularTemplate,
  avatar: avatarAngularTemplate,
  divider: dividerAngularTemplate,
  link: linkAngularTemplate,
  text: textAngularTemplate,
  'radio-group': radioGroupAngularTemplate,
  card: cardAngularTemplate,
};

/**
 * Generate component code based on component type, tokens, and strategy
 */
export function generateCode(
  componentType: ComponentType,
  tokens: DesignTokens,
  strategy: GenerationStrategy = 'web-component'
): GeneratedFile[] {
  let templates: Partial<Record<ComponentType, (tokens: DesignTokens) => GeneratedFile[]>>;

  switch (strategy) {
    case 'web-component':
      templates = litTemplates;
      break;
    case 'native-react':
      templates = nativeReactTemplates;
      break;
    case 'native-angular':
      templates = nativeAngularTemplates;
      break;
    default:
      throw new Error(`Unknown generation strategy: ${strategy}`);
  }

  const templateFn = templates[componentType];

  if (!templateFn) {
    throw new Error(`No template found for component: ${componentType} with strategy: ${strategy}`);
  }

  return templateFn(tokens);
}