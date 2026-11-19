export interface ComponentItem {
  id: string;
  name: string;
  description: string;
  category: 'Buttons' | 'Inputs' | 'Navigation' | 'Cards' | 'Feedback' | 'Data Display' | 'Layout';
  tags: string[];
  htmlCode: string;
  tsCode: string;
  interactive?: boolean;
}

export interface IconItem {
  id: string;
  name: string;
  category: 'Navigation' | 'Actions' | 'Media' | 'Development' | 'Commerce' | 'Communication';
  svgPath: string; // The inner SVG path content or full SVG
  tags: string[];
}

export type CanvasElementType = 
  | 'button' 
  | 'card' 
  | 'input' 
  | 'alert' 
  | 'badge' 
  | 'avatar' 
  | 'navbar' 
  | 'heading' 
  | 'table';

export interface CanvasElement {
  id: string;
  type: CanvasElementType;
  label: string;
  props: {
    text?: string;
    variant?: string;
    size?: string;
    color?: string;
    rounded?: string;
    subtext?: string;
    placeholder?: string;
    status?: string;
  };
}

export interface ThemeConfig {
  mode: 'light' | 'dark';
  primaryColor: 'indigo' | 'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | 'cyan';
  radius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  fontFamily: 'Inter' | 'JetBrains Mono' | 'Roboto' | 'Poppins';
  spacing: 'compact' | 'normal' | 'spacious';
}

export interface TemplateItem {
  id: string;
  title: string;
  category: 'Landing Pages' | 'Dashboards' | 'Auth' | 'Profiles' | 'Admin Panels' | 'Portfolio';
  description: string;
  badge: string;
  features: string[];
  htmlCode: string;
  tsCode: string;
}
