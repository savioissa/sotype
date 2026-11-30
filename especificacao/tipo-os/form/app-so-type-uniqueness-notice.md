# app-so-type-uniqueness-notice

### Aplicação
Aviso sobre a regra de unicidade do Tipo OS: a combinação de Tipo OS Tipo, Tipo OS Descrição,
Tipo OS Tecnologia e Tipo OS Detalhe não pode se repetir. Fica dentro de
`app-so-type-form`, entre a linha de Código e Resumo e os campos da combinação, e só aparece em
edição (criação e home em edição). Quem decide o estado é o formulário (ver
`app-so-type-form.md` › Aviso de unicidade).

### Entradas e saídas
| Nome    | Tipo    | Descrição |
| ------- | ------- | --------- |
| `state` | Entrada | Estado do aviso: `info` (combinação incompleta), `error` (combinação já usada) ou `success` (combinação disponível). Padrão: `info`. |

### Elementos

#### Ícone
- **Ícone:** `pi pi-info-circle` (info), `pi pi-times-circle` (error) ou `pi pi-check-circle` (success)
- **CSS:** `.so-type-notice .pi`; alinhado à primeira linha do texto

#### Texto
- **Tag:**
  - info: `iclass.generic.label.so-type-unique-info`
  - error: `iclass.generic.label.so-type-unique-error`
  - success: `iclass.generic.label.so-type-unique-success`
- **Regras:** as três mensagens recebem, nos parâmetros `{0}` a `{3}`, os nomes dos campos da
  combinação, traduzidos: `iclass.generic.label.so-type-type`, `iclass.generic.label.so-type-description`,
  `iclass.generic.label.so-type-technology` e `iclass.generic.label.so-type-detail`.

### Layout
Uma caixa de largura total (`.so-type-notice` mais a variação do estado), com o ícone à esquerda
e o texto à direita, em linha. A caixa é anunciada a leitores de tela quando o texto muda
(`role="status"`, `aria-live="polite"`).

### Estados
| Estado  | Quando | O que deve ser exibido |
| ------- | ------ | ---------------------- |
| info    | Falta preencher algum dos quatro campos da combinação | Caixa azul (`.so-type-notice--info`), ícone `pi pi-info-circle` e `iclass.generic.label.so-type-unique-info` |
| error   | Os quatro campos estão preenchidos e outro Tipo OS já usa essa combinação | Caixa vermelha (`.so-type-notice--error`), ícone `pi pi-times-circle` e `iclass.generic.label.so-type-unique-error` |
| success | Os quatro campos estão preenchidos e nenhum outro Tipo OS usa essa combinação | Caixa verde (`.so-type-notice--success`), ícone `pi pi-check-circle` e `iclass.generic.label.so-type-unique-success` |

### CSS
| Classe                  | Definição |
| ----------------------- | --------- |
| .so-type-notice         | display: flex;<br>align-items: flex-start;<br>gap: 0.5rem;<br>padding: 10px 12px;<br>border: 1px solid;<br>border-radius: 6px;<br>font-family: 'Geist', sans-serif;<br>font-size: 13px;<br>line-height: 20px; |
| .so-type-notice .pi     | margin-top: 0.15rem; |
| .so-type-notice--info   | color: var(--blue-500, #3b82f6);<br>border-color: var(--blue-500, #3b82f6);<br>background: var(--blue-50, #f5f9ff); |
| .so-type-notice--error  | color: var(--red-600, #dc2626);<br>border-color: var(--red-500, #ef4444);<br>background: var(--red-50, #fff5f5); |
| .so-type-notice--success| color: var(--green-700, #15803d);<br>border-color: var(--green-500, #22c55e);<br>background: var(--green-50, #f4fcf7); |
