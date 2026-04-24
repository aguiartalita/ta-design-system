import { Component, ChangeDetectionStrategy } from '@angular/core';
import { FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { ButtonComponent } from '../design-system/button/button.component';
import { InputComponent }  from '../design-system/input/input.component';
import { BadgeComponent }  from '../design-system/badge/badge.component';
import { AlertComponent }  from '../design-system/alert/alert.component';

interface NavItem {
  id: string;
  label: string;
  category: 'tokens' | 'components';
}

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, ButtonComponent, InputComponent, BadgeComponent, AlertComponent],
  selector: 'app-showcase',
  templateUrl: './showcase.component.html',
  styleUrls: ['./showcase.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShowcaseComponent {
  activeSection = 'tokens-colors';

  navItems: NavItem[] = [
    { id: 'tokens-colors',     label: 'Cores',       category: 'tokens' },
    { id: 'tokens-typography', label: 'Tipografia',   category: 'tokens' },
    { id: 'tokens-spacing',    label: 'Espaçamento',  category: 'tokens' },
    { id: 'comp-button',       label: 'Button',       category: 'components' },
    { id: 'comp-input',        label: 'Input',        category: 'components' },
    { id: 'comp-badge',        label: 'Badge',        category: 'components' },
    { id: 'comp-alert',        label: 'Alert',        category: 'components' },
  ];

  // Demo state
  isLoading = false;

  emailControl = new FormControl('', [Validators.required, Validators.email]);

  colorTokens = [
    { name: '--color-brand-primary',   label: 'Brand Primary',   hex: '#2563EB' },
    { name: '--color-success',         label: 'Success',         hex: '#16A34A' },
    { name: '--color-warning',         label: 'Warning',         hex: '#CA8A04' },
    { name: '--color-error',           label: 'Error',           hex: '#DC2626' },
    { name: '--color-info',            label: 'Info',            hex: '#2563EB' },
    { name: '--color-text-primary',    label: 'Text Primary',    hex: '#0F172A' },
    { name: '--color-text-secondary',  label: 'Text Secondary',  hex: '#475569' },
    { name: '--color-text-tertiary',   label: 'Text Tertiary',   hex: '#94A3B8' },
    { name: '--color-border',          label: 'Border',          hex: '#E2E8F0' },
    { name: '--color-surface',         label: 'Surface',         hex: '#FFFFFF' },
    { name: '--color-surface-raised',  label: 'Surface Raised',  hex: '#F8FAFC' },
    { name: '--color-surface-overlay', label: 'Surface Overlay', hex: '#F1F5F9' },
  ];

  spacingTokens = [
    { name: '--space-1', value: '4px'  },
    { name: '--space-2', value: '8px'  },
    { name: '--space-3', value: '12px' },
    { name: '--space-4', value: '16px' },
    { name: '--space-5', value: '20px' },
    { name: '--space-6', value: '24px' },
    { name: '--space-8', value: '32px' },
    { name: '--space-10','value': '40px' },
    { name: '--space-12', value: '48px' },
    { name: '--space-16', value: '64px' },
  ];

  navigate(id: string): void {
    this.activeSection = id;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  simulateLoading(): void {
    this.isLoading = true;
    setTimeout(() => (this.isLoading = false), 2500);
  }

  get emailError(): string {
    if (this.emailControl.touched && this.emailControl.errors) {
      if (this.emailControl.errors['required']) return 'E-mail é obrigatório.';
      if (this.emailControl.errors['email'])    return 'Formato de e-mail inválido.';
    }
    return '';
  }
}
