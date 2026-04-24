import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'error' | 'info';
export type BadgeSize    = 'sm' | 'md';

/**
 * BadgeComponent — ta-badge
 *
 * Decisão de design:
 * - Badges são informativos, nunca interativos.
 *   Por isso não são <button> — são <span> com role="status" quando necessário.
 * - O ponto (dot) é opcional: útil quando o badge representa um estado
 *   em tempo real (online/offline, live, processando).
 *
 * @example
 * <ta-badge variant="success">Ativo</ta-badge>
 * <ta-badge variant="warning" [dot]="true">Em revisão</ta-badge>
 * <ta-badge variant="error">Bloqueado</ta-badge>
 */
@Component({
   standalone: true,
  imports: [CommonModule],
  selector: 'ta-badge',
  template: `
    <span class="ta-badge" [class]="'ta-badge--' + variant + ' ta-badge--' + size">
      <span *ngIf="dot" class="ta-badge__dot" aria-hidden="true"></span>
      <ng-content></ng-content>
    </span>
  `,
  styleUrls: ['./badge.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeComponent {
  @Input() variant: BadgeVariant = 'neutral';
  @Input() size: BadgeSize = 'md';
  @Input() dot = false;
}
