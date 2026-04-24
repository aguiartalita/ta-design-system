import {
  Component,
  Input,
  Output,
  EventEmitter,
  ChangeDetectionStrategy,
} from '@angular/core';

import { CommonModule } from '@angular/common';

export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

/**
 * AlertComponent — ta-alert
 *
 * Decisão de design:
 * - role="alert" + aria-live="polite" garante que leitores de tela
 *   anunciem o alerta quando ele aparece dinamicamente.
 * - O dismiss é opcional: alertas de erro geralmente não devem ser
 *   dispensáveis até que o usuário tome uma ação.
 * - O slot "actions" permite colocar botões dentro do alerta
 *   sem acoplar lógica de negócio ao componente.
 *
 * @example
 * <ta-alert variant="error" title="Falha ao salvar">
 *   Verifique sua conexão e tente novamente.
 * </ta-alert>
 *
 * <ta-alert variant="success" [dismissible]="true" (dismissed)="onDismiss()">
 *   Dados salvos com sucesso.
 * </ta-alert>
 */
@Component({
   standalone: true,
  imports: [CommonModule],
  selector: 'ta-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AlertComponent {
  @Input() variant: AlertVariant = 'info';
  @Input() title = '';
  @Input() dismissible = false;

  @Output() dismissed = new EventEmitter<void>();

  visible = true;

  get iconPath(): string {
    const icons: Record<AlertVariant, string> = {
      info:    'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
      success: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
      warning: 'M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z',
      error:   'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z',
    };
    return icons[this.variant];
  }

  dismiss(): void {
    this.visible = false;
    this.dismissed.emit();
  }
}
