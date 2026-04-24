import {
  Component,
  Input,
  forwardRef,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import {
  ControlValueAccessor,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';

/**
 * InputComponent — ta-input
 *
 * Decisão de design:
 * - Implementa ControlValueAccessor para integração nativa com
 *   ReactiveFormsModule e FormsModule — sem bindings extras.
 * - O estado de erro pode vir de fora (errorMessage @Input) ou
 *   pode ser lido automaticamente de um FormControl pai (caso futuro).
 * - Password toggle: melhora UX sem adicionar dependência externa.
 * - O label e o helper text fazem parte do componente para garantir
 *   que aria-labelledby e aria-describedby estejam sempre corretos.
 *
 * @example
 * <ta-input
 *   label="E-mail corporativo"
 *   type="email"
 *   placeholder="nome@empresa.com"
 *   [formControl]="emailControl"
 *   [errorMessage]="emailControl.errors?.['required'] ? 'Campo obrigatório' : ''"
 * />
 */
@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'ta-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor {
  @Input() label = '';
  @Input() type: InputType = 'text';
  @Input() placeholder = '';
  @Input() helperText = '';
  @Input() errorMessage = '';
  @Input() disabled = false;
  @Input() required = false;
  @Input() id = `ta-input-${Math.random().toString(36).slice(2, 8)}`;

  value = '';
  isFocused = false;
  showPassword = false;

  // CVA boilerplate
  private onChange: (v: string) => void = () => {};
  private onTouched: () => void = () => {};

  constructor(private cdr: ChangeDetectorRef) {}

  get inputType(): string {
    if (this.type === 'password') {
      return this.showPassword ? 'text' : 'password';
    }
    return this.type;
  }

  get hasError(): boolean {
    return !!this.errorMessage;
  }

  get helperOrErrorId(): string {
    return `${this.id}-helper`;
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.value = input.value;
    this.onChange(this.value);
  }

  onFocus(): void {
    this.isFocused = true;
  }

  onBlur(): void {
    this.isFocused = false;
    this.onTouched();
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // ControlValueAccessor
  writeValue(value: string): void {
    this.value = value ?? '';
    this.cdr.markForCheck();
  }

  registerOnChange(fn: (v: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    this.cdr.markForCheck();
  }
}
