# TA Design System

> Biblioteca de componentes Angular com tokens semânticos, estados completos e documentação de decisões técnicas.

[![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)](https://angular.io)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![WCAG](https://img.shields.io/badge/Acessibilidade-WCAG%202.1%20AA-16A34A)](https://www.w3.org/WAI/WCAG21/quickref/)

---

## O problema que resolvi

Em aplicações frontend de médio e grande porte, inconsistência visual é um problema recorrente.
Cada módulo ou time cria seus próprios botões, inputs e alertas — com comportamentos diferentes, nomes diferentes e acessibilidade ignorada.

Na prática, isso gera:
- Estados de `loading` implementados de formas diferentes em cada parte da aplicação
- Inputs sem `aria-describedby` nas mensagens de erro
- Nenhuma fonte de verdade para tokens de cor — `#2563EB` hardcoded em dezenas de lugares

**O que criei:** uma biblioteca que é a fonte de verdade da interface — da cor ao componente.

---

## Por que assim? Decisões técnicas

### Tokens semânticos, não primitivos

```scss
// ❌ Não faço isso
color: #2563EB;

// ✅ Faço isso
color: var(--color-brand-primary);
```

Um token semântico carrega **intenção**, não valor. Mudar a paleta de azul para verde atualiza toda a interface em um único lugar.

---

### Standalone Components (Angular 21)

Todos os componentes são `standalone: true` — a arquitetura padrão do Angular moderno.

```typescript
@Component({
  standalone: true,
  imports: [CommonModule],
  selector: 'ta-button',
})
export class ButtonComponent {}
```

NgModule era uma camada de indireção sem valor real em projetos focados em componentes. Com standalone, as dependências ficam explícitas no próprio componente — você lê o arquivo e sabe exatamente o que ele precisa.

---

### ControlValueAccessor no Input

O `ta-input` implementa `ControlValueAccessor`, então integra nativamente com `ReactiveFormsModule` sem nenhum binding extra:

```html
<ta-input
  label="E-mail"
  [formControl]="emailControl"
  [errorMessage]="emailError"
/>
```

A alternativa — apenas `@Input value` + `@Output valueChange` — obrigaria quem usa o componente a gerenciar o estado do campo manualmente em cada lugar.

---

### ChangeDetection.OnPush em todos os componentes

```typescript
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
})
```

Componentes de design system são puramente apresentacionais — candidatos perfeitos para OnPush. O resultado é zero re-renders desnecessários: o componente só atualiza quando seus `@Inputs` mudam.

---

### O host recebe as classes (não o elemento interno)

```typescript
@HostBinding('class') get hostClass(): string {
  return `ta-btn ta-btn--${this.variant} ta-btn--${this.size}`;
}
```

Isso permite usar o componente como `inline` ou `block` dependendo do contexto, sem precisar de um `<div>` wrapper externo. A alternativa criaria problemas de layout difíceis de debugar.

---

### Acessibilidade como requisito, não como afterthought

- `role="alert"` + `aria-live="polite"` no Alert → screen readers anunciam automaticamente
- `aria-describedby` nos Inputs → helper text e mensagem de erro são lidos corretamente
- `aria-busy="true"` no loading state do Button → o estado é comunicado para assistive technologies
- `aria-label` no toggle de senha → ação clara mesmo sem contexto visual
- Todos os componentes navegáveis por teclado com `:focus-visible`

---

## Componentes

| Componente | Variantes | Estados | ControlValueAccessor |
|-----------|-----------|---------|----------------------|
| `ta-button` | primary, secondary, ghost, outline, danger | default, hover, loading, disabled | — |
| `ta-input`  | text, email, password, number... | default, focused, error, disabled | ✅ |
| `ta-badge`  | neutral, primary, success, warning, error, info | static, com dot animado | — |
| `ta-alert`  | info, success, warning, error | dismissible, com action slot | — |

---

## Como rodar

```bash
git clone https://github.com/aguiartalita/ta-design-system
cd ta-design-system
npm install
ng serve
```

Acesse `http://localhost:4200` para ver a showcase com todos os componentes, tokens e variantes.

---

## Estrutura do projeto

src/
├── styles/
│   └── _tokens.scss       # Todos os design tokens (cores, tipografia, espaçamento)
└── app/
├── design-system/
│   ├── button/        # ButtonComponent — standalone
│   ├── input/         # InputComponent — standalone + ControlValueAccessor
│   ├── badge/         # BadgeComponent — standalone
│   └── alert/         # AlertComponent — standalone
└── showcase/          # Página de documentação interativa

---

## O que eu faria diferente em v2

- **Storybook**: facilita testes visuais automatizados e documentação de props com ArgTypes
- **Testes unitários com Jest**: prioridade em componentes com lógica — Input CVA e Button loading state
- **Tokens em JSON via Style Dictionary**: gerar CSS, SCSS e variáveis mobile de uma única fonte
- **Dark mode**: as CSS vars já estão prontas — basta adicionar um seletor `[data-theme="dark"]` e sobrescrever os valores
- **Signal-based inputs** (Angular 17+): substituir `@Input()` por `input()` para reatividade granular sem `ChangeDetectorRef`

---

*Desenvolvido por [Talita Aguiar](https://github.com/aguiartalita) como estudo de design system front-end com foco em arquitetura, acessibilidade e escalabilidade.*
