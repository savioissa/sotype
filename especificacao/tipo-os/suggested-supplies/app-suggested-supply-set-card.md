# app-suggested-supply-set-card

### Aplicação
Card de um conjunto de insumos sugeridos: código, status e quantidade de insumos, com uma seta
que abre a tabela dos insumos sugeridos do conjunto. Tem dois modos:

- **Vinculado** (padrão): na seção Conjunto de Insumos sugeridos de
  `app-so-type-suggested-supply-sets`, um por conjunto da página atual, com "Desvincular" e "Abrir".
- **Selecionável:** em `app-suggested-supply-set-link-panel`, um por conjunto da página atual, com
  a caixa de seleção à esquerda e sem "Desvincular".

O card não desvincula nada: só avisa o pai, que pede a confirmação.

### Componentização
| Componente                   | Tipo    | Onde é usado |
| ---------------------------- | ------- | ------------ |
| `app-suggested-supply-table` | Interno | Abaixo da linha do card, quando expandido (`app-suggested-supply-table.md`) |
| `app-icl-generic-navigation-handler` | Externo | Botão "Abrir", à direita do card |
| `p-checkbox`                 | Externo | Caixa de seleção, só no modo selecionável |
| `p-button`                   | Externo | Seta de expandir e botão "Desvincular" |

### Entradas e saídas
| Nome             | Tipo    | Descrição |
| ---------------- | ------- | --------- |
| `supplySet`      | Entrada | O conjunto exibido, com os insumos sugeridos já resolvidos. Obrigatória. |
| `selectable`     | Entrada | Modo selecionável: caixa de seleção e sem "Desvincular". Padrão: não. |
| `selected`       | Entrada | Se a caixa de seleção está marcada. Padrão: não. |
| `expanded`       | Entrada | Se o card começa expandido. Padrão: não. |
| `selectedChange` | Saída   | Emitida ao marcar ou desmarcar a caixa, com o novo valor. |
| `unlink`         | Saída   | Emitida ao clicar em "Desvincular", com o conjunto. |

### Elementos

#### Caixa de seleção
- **Componente:** `p-checkbox` (binária)
- **Comportamento:** ao clicar, emite o novo valor (`selectedChange`).
- **Regras:** só no modo selecionável. Marcar não muda a borda nem o fundo do card.

#### Seta de expandir
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Ícone:** `pi pi-chevron-right` (recolhido) ou `pi pi-chevron-down` (expandido)
- **Componente:** `p-button` (diretiva `pButton`), só com o ícone
- **CSS:** `btn--md btn--text .set-card__toggle`; botão sem fundo nem borda, ícone de 12px em cinza-escuro
- **Comportamento:** ao clicar, abre ou fecha a tabela de insumos sugeridos do conjunto.
- **Regras:** indica se está expandido (`aria-expanded`). Começa recolhido. Expandir não muda a
  seleção.

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **CSS:** rótulo `card-label`; valor `card-input white-space-nowrap overflow-hidden text-overflow-ellipsis` (PrimeFlex); truncado com reticências em uma linha
- **Regras:** o card não tem descrição.
- **Origem do dado:** `DTO:code` do conjunto

#### Status
- **Tag:** `portal.generic.label.status` (rótulo); valor com a tag do status (tabela abaixo)
- **CSS:** coluna `w-6rem flex-shrink-0` (PrimeFlex); etiqueta `.set-card__status-badge` (+ `.set-card__status-badge--inactive`); etiqueta pequena, de cantos redondos, fundo claro e texto colorido, sem parecer botão
- **Regras:** o status só informa: conjunto inativo pode ser vinculado e copiado normalmente.
- **Origem do dado:** `DTO:status` (enum)

| Valor    | Significado | Tag exibida                     | Cor da etiqueta |
| -------- | ----------- | ------------------------------- | --------------- |
| active   | Ativo       | `portal.generic.label.active`   | Verde-claro (`.set-card__status-badge`) |
| inactive | Inativo     | `portal.generic.label.inactive` | Cinza (`.set-card__status-badge--inactive`) |

#### Qtd. de insumos
- **Tag:** `iclass.generic.label.supplies-quantity` (rótulo)
- **CSS:** coluna `align-items-end text-right` (PrimeFlex); valor `card-input font-semibold` (PrimeFlex), em negrito
- **Regras:** quantos insumos sugeridos o conjunto tem (pelo menos 1).
- **Origem do dado:** quantidade de insumos sugeridos do conjunto

#### Botão "Desvincular"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Ícone:** "link quebrado", o mesmo de `app-suggested-supply-card.md` › Botão "Desvincular"
- **Componente:** `p-button` (diretiva `pButton`), com o ícone dentro
- **CSS:** `btn--md btn--text .set-card__action--danger`; botão sem fundo nem borda, ícone vermelho
- **Comportamento:** ao clicar, emite o conjunto (`unlink`).
- **Regras:** só no modo vinculado.

#### Botão "Abrir"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Ícone:** `pi pi-window-maximize`
- **Componente:** `app-icl-generic-navigation-handler` (aparência e comportamento interno são os dele), com o código do conjunto como nome do registro
- **Comportamento:** ao clicar, abre o conjunto numa nova aba do navegador. Na casca, o botão ainda não tem destino.

#### Tabela de insumos sugeridos
- **Componente:** `app-suggested-supply-table`, com os insumos sugeridos do conjunto
- **CSS:** `block mt-2` (PrimeFlex)
- **Regras:** só aparece expandido.

### Layout
O card (`reg-card px-3 py-2` (PrimeFlex)) tem uma linha (`flex align-items-center gap-3`
(PrimeFlex)) com, da esquerda para a direita: caixa de seleção (só selecionável), seta, Código
(ocupa o espaço livre, `flex-1 min-w-0`), Status (6rem de largura), Qtd. de insumos
(alinhada à direita) e as ações (`flex align-items-center gap-1` (PrimeFlex)). Expandido, a tabela aparece abaixo da linha, na
largura do card.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Padrão (vinculado) | Modo padrão, recolhido | Linha do card com "Desvincular" e "Abrir" |
| Selecionável | `selectable` | Caixa de seleção à esquerda; só "Abrir" |
| Selecionado | Selecionável e marcado | Caixa marcada; o card não muda de cor |
| Expandido | Depois de clicar na seta | Seta para baixo e a tabela de insumos sugeridos |
| Ativo | Status ativo | Etiqueta verde-clara |
| Inativo | Status inativo | Etiqueta cinza |
| Hover/foco | Ponteiro sobre a seta ou um botão de ação | Realce dos botões, que é o do `p-button` e do `app-icl-generic-navigation-handler`; o card não muda |

### CSS
| Classe                                             | Definição |
| -------------------------------------------------- | --------- |
| :host                                              | display: block; |
| .set-card__toggle                                  | color: #1F2937; |
| :host ::ng-deep .set-card__toggle .p-button-icon   | font-size: 12px; |
| .set-card__action--danger                          | color: #DC2626; |
| .set-card__status-badge                            | align-self: flex-start;<br>padding: 1px 8px;<br>border-radius: 999px;<br>background: #F0FDF4;<br>color: #15803D;<br>font-family: 'Geist', sans-serif;<br>font-size: 12px;<br>line-height: 18px;<br>font-weight: 500; |
| .set-card__status-badge--inactive                  | background: #F3F4F6;<br>color: #6B7280; |
