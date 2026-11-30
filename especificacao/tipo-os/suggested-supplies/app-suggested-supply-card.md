# app-suggested-supply-card

### Aplicação
Card de um insumo sugerido: o insumo, o código e as quantidades. Tem dois modos:

- **Vinculado** (padrão): na seção Insumos sugeridos de `app-so-type-suggested-supplies`, um por
  insumo sugerido da página atual, com as ações "Desvincular" e "Abrir".
- **Selecionável:** em `app-suggested-supply-link-panel` e `app-suggested-supply-set-new`, um por
  insumo sugerido da página atual, com a caixa de seleção à esquerda e sem "Desvincular".

O card não desvincula nada: só avisa o pai, que pede a confirmação (ver `../README.md` › Páginas ›
Insumos sugeridos › Fluxo entre os componentes).

### Componentização
| Componente   | Tipo    | Onde é usado |
| ------------ | ------- | ------------ |
| `app-icl-generic-navigation-handler` | Externo | Botão "Abrir", à direita do card |
| `p-checkbox` | Externo | Caixa de seleção, só no modo selecionável |
| `p-button` | Externo | Botão "Desvincular", só no modo vinculado |

### Entradas e saídas
| Nome              | Tipo    | Descrição |
| ----------------- | ------- | --------- |
| `suggestedSupply` | Entrada | O insumo sugerido exibido, com o insumo já resolvido. Obrigatória. |
| `selectable`      | Entrada | Modo selecionável: caixa de seleção e sem "Desvincular". Padrão: não. |
| `selected`        | Entrada | Se a caixa de seleção está marcada. Padrão: não. |
| `selectedChange`  | Saída   | Emitida ao marcar ou desmarcar a caixa, com o novo valor (marcada ou não). |
| `unlink`          | Saída   | Emitida ao clicar em "Desvincular", com o insumo sugerido. |

### Elementos

#### Caixa de seleção
- **Componente:** `p-checkbox` (binária)
- **Comportamento:** ao clicar, emite o novo valor (`selectedChange`).
- **Regras:** só no modo selecionável. Marcar não muda a borda nem o fundo do card.

#### Bloco do insumo
- **Tag:** rótulo com a tag do tipo do insumo (ver `app-suggested-supply-table.md` › Tabela de tipo do insumo)
- **Ícone:** `pi pi-window-maximize` à direita do bloco; na casca, só visual, sem ação
- **CSS:** `expandable-list-card-address flex align-items-center justify-content-between gap-2 min-w-0`
  (PrimeFlex); textos em `flex flex-column min-w-0` (PrimeFlex); rótulo `card-label`; texto `card-input
  white-space-nowrap overflow-hidden text-overflow-ellipsis` (PrimeFlex); ícone `text-sm` (PrimeFlex);
  fundo cinza-claro com borda fina e cantos arredondados; texto truncado com reticências em uma linha
- **Regras:** o texto é a descrição do insumo (material acrescenta " - " e a unidade de medida) e,
  quando o insumo tem código, um "•" e o código em cinza (`card-label`). Ex.: "Cabo drop - M • MAT-001".

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **CSS:** `flex flex-column min-w-0` (PrimeFlex); rótulo `card-label`; valor `card-input`
- **Origem do dado:** `DTO:code` do insumo sugerido

#### Qtd. Inf/ Sup
- **Tag:** `iclass.generic.label.lower-upper-quantity` (rótulo)
- **CSS:** `flex flex-column min-w-0 align-items-end text-right` (PrimeFlex); rótulo `card-label`; valor `card-input`
- **Regras:** "inferior / superior", cada uma com a unidade de medida quando o insumo é material
  (ex.: "10 M / 50 M"); números inteiros com separador de milhar sempre no formato pt-BR, por
  decisão do time.
- **Origem do dado:** `DTO:lowerQuantity` e `DTO:upperQuantity`

#### Qtd. Sugerida
- **Tag:** `iclass.generic.label.suggested-quantity` (rótulo)
- **CSS:** os mesmos de Qtd. Inf/ Sup; valor `card-input font-semibold` (PrimeFlex), em negrito
- **Regras:** mesmo formato das quantidades acima.
- **Origem do dado:** `DTO:suggestedQuantity`

#### Botão "Desvincular"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Ícone:** "link quebrado" (`link_off`, do Material Icons, em SVG de 16px), porque o PrimeIcons 7 não tem um ícone equivalente
- **Componente:** `p-button` (diretiva `pButton`), com o ícone dentro
- **CSS:** `btn--md btn--text .ss-card__action--danger`; botão sem fundo nem borda, ícone vermelho
- **Comportamento:** ao clicar, emite o insumo sugerido (`unlink`).
- **Regras:** só no modo vinculado.

#### Botão "Abrir"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `app-icl-generic-navigation-handler` (aparência e comportamento interno são os dele), com o código do insumo sugerido como nome do registro
- **Ícone:** `pi pi-window-maximize`
- **Comportamento:** ao clicar, abre o insumo sugerido numa nova aba do navegador. Na casca, o botão ainda não tem destino.

### Layout
O card (`.ss-card reg-card px-3 py-2` (PrimeFlex)) é uma grade de uma linha, centralizada na vertical, com as colunas:

1. caixa de seleção (só no modo selecionável, `.ss-card--selectable`);
2. bloco do insumo, a coluna mais larga;
3. Código;
4. Qtd. Inf/ Sup, alinhada à direita;
5. Qtd. Sugerida, alinhada à direita;
6. ações ("Desvincular", só no modo vinculado, e "Abrir"), lado a lado (`flex align-items-center gap-1` (PrimeFlex)).

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Vinculado | Modo padrão | Sem caixa; "Desvincular" e "Abrir" |
| Selecionável | `selectable` | Caixa de seleção à esquerda; só "Abrir" |
| Selecionado | Selecionável e marcado | Caixa marcada; o card não muda de cor |
| Hover/foco | Ponteiro sobre um botão de ação | Realce dos botões, que é o do `p-button` e do `app-icl-generic-navigation-handler`; o card não muda |

### CSS
| Classe                   | Definição                                                                                                                                                 |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| .ss-card                 | display: grid;<br>grid-template-columns: minmax(0, 2.2fr) minmax(0, 0.8fr) minmax(0, 1fr) minmax(0, 0.8fr) auto;<br>align-items: center;<br>gap: 0.75rem; |
| .ss-card--selectable     | grid-template-columns: auto minmax(0, 2.2fr) minmax(0, 0.8fr) minmax(0, 1fr) minmax(0, 0.8fr) auto;                                                       |
| .ss-card__action--danger | color: #DC2626;                                                                                                                                           |
