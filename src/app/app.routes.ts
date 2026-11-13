import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { ComponentStudioComponent } from './features/component-studio/component-studio.component';
import { IconsStudioComponent } from './features/icons-studio/icons-studio.component';
import { VisualBuilderComponent } from './features/visual-builder/visual-builder.component';
import { CodeStudioComponent } from './features/code-studio/code-studio.component';
import { ThemeStudioComponent } from './features/theme-studio/theme-studio.component';
import { TemplatesComponent } from './features/templates/templates.component';
import { DocumentationComponent } from './features/documentation/documentation.component';
import { AccessibilityComponent } from './features/accessibility/accessibility.component';
import { AssistantComponent } from './features/assistant/assistant.component';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: 'dashboard', component: DashboardComponent, title: 'Dashboard | NgCraft Studio' },
  { path: 'components', component: ComponentStudioComponent, title: 'Components | NgCraft Studio' },
  { path: 'icons', component: IconsStudioComponent, title: 'Icons Studio | NgCraft Studio' },
  { path: 'builder', component: VisualBuilderComponent, title: 'Visual Builder | NgCraft Studio' },
  { path: 'code-studio', component: CodeStudioComponent, title: 'Code Studio | NgCraft Studio' },
  { path: 'theme', component: ThemeStudioComponent, title: 'Theme Studio | NgCraft Studio' },
  { path: 'templates', component: TemplatesComponent, title: 'Template Gallery | NgCraft Studio' },
  { path: 'docs', component: DocumentationComponent, title: 'Documentation | NgCraft Studio' },
  { path: 'a11y', component: AccessibilityComponent, title: 'Accessibility Scanner | NgCraft Studio' },
  { path: 'assistant', component: AssistantComponent, title: 'Smart Assistant | NgCraft Studio' },
  { path: '**', redirectTo: 'dashboard' }
];
