import {
  Component,
  Input,
  ChangeDetectionStrategy,
  HostBinding,
} from '@angular/core';
import { CommonModule } from '@angular/common';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'outline';
export type ButtonSize    = 'sm' | 'md' | 'lg';

/**
 * ButtonComponent — ta-button
 *
 * Decisão de design:
 * - O host recebe as classes CSS (não o elemento interno <button>).
 *   Isso permite que o componente seja usado como bloco inline ou block
 *   sem precisar de um wrapper extra.
 * - ChangeDetectionStrategy.OnPush: o componente só re-renderiza quando
 *   seus @Inputs mudam — sem surpresas de performance.
 * - O atributo [disabled] fica no <button> nativo, não no host,
 *   para manter a semântica correta para assistive technologies.
 *
 * @example
 * <ta-button variant="primary" size="md" [loading]="isSaving">
 *   Salvar
 * </ta-button>
 *
 * <ta-button variant="danger" [disabled]="!hasPermission">
 *   Excluir
 * </ta-button>
 */
@Component({
   standalone: true,
     imports: [CommonModule],
  selector: 'ta-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonComponent {
  @Input() variant: ButtonVariant = 'primary';
  @Input() size: ButtonSize = 'md';
  @Input() loading = false;
  @Input() disabled = false;
  @Input() fullWidth = false;
  @Input() type: 'button' | 'submit' | 'reset' = 'button';

  /**
   * Aria label para o estado de carregamento.
   * Se não definido, usa o texto do slot padrão.
   */
  @Input() loadingLabel = 'Carregando…';

  @HostBinding('class') get hostClass(): string {
    return [
      'ta-btn',
      `ta-btn--${this.variant}`,
      `ta-btn--${this.size}`,
      this.fullWidth ? 'ta-btn--full' : '',
      this.loading ? 'ta-btn--loading' : '',
    ]
      .filter(Boolean)
      .join(' ');
  }

  @HostBinding('attr.aria-disabled')
  get ariaDisabled(): boolean {
    return this.disabled || this.loading;
  }
}
