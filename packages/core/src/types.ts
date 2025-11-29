import { DesignTokens } from '@atomic/tokens';

export type { DesignTokens };

export interface GeneratedFile {
  fileName: string;
  content: string;
  language: 'typescript' | 'html' | 'css' | 'json';
  description: string;
}

export type GenerationStrategy = 'web-component' | 'native-react' | 'native-angular';

export type ComponentType = 'button' | 'checkbox' | 'checkbox-group' | 'input' | 'card' | 'radio' | 'toggle' | 'label' | 'badge' | 'spinner' | 'icon' | 'avatar' | 'divider' | 'link' | 'text' | 'radio-group' | 'select' | 'form-field';

export interface ComponentDefinition {
  id: ComponentType;
  name: string;
  type: 'atom' | 'molecule' | 'organism';
  description: string;
}

export interface GeneratorOutput {
  strategy: GenerationStrategy;
  files: GeneratedFile[];
}