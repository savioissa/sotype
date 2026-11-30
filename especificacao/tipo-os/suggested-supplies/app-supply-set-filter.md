# app-supply-set-filter

### Aplicação
Filtro de conjuntos de insumos sugeridos. É usado em dois lugares, sempre com duas instâncias (uma
para o painel e outra para os chips): a seção Conjunto de Insumos sugeridos de
`app-so-type-suggested-supply-sets` e o painel de vincular conjunto
(`app-suggested-supply-set-link-panel`). O filtro só edita os valores; quem o aplica é o
"Atualizar" de cada lugar.

### Componentização
| Componente      | Tipo    | Onde é usado |
| --------------- | ------- | ------------ |
| `p-dropdown`    | Externo | Operadores de Código e Código do insumo (parte Painel) |
| `p-multiSelect` | Externo | Status (parte Painel) |
| `p-chip`        | Externo | Um chip por filtro preenchido (parte Chips) |
| `p-button`      | Externo | Botão "Limpar filtros" (parte Chips) |

### Entradas e saídas
| Nome           | Tipo    | Descrição |
| -------------- | ------- | --------- |
| `filtro`       | Entrada | O filtro em edição. Obrigatória. Padrão: textos vazios com Contém e nenhum status. |
| `parte`        | Entrada | `painel` (campos) ou `chips` (Filtros selecionados). Padrão: `painel`. |
| `filtroChange` | Saída   | Emitida a cada alteração, com o filtro inteiro. |

### Elementos

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **Componente:** operador em `p-dropdown`; valor em `pInputText`
- **CSS:** os mesmos dos filtros de texto de `app-suggested-supply-filter.md`
- **Comportamento:** ao mudar o operador ou digitar, emite o filtro inteiro.
- **Regras:** compara o código do conjunto. Operadores e forma de comparar: os do filtro da lista
  (ver `../list/app-so-type-filter.md` › Filtros de texto: Código e Resumo).

#### Status
- **Tag:** `portal.generic.label.status` (rótulo); opções com as tags do status (ver `app-suggested-supply-set-card.md` › Status)
- **Componente:** `p-multiSelect`, largura total, sem cabeçalho, lista anexada ao `body`
- **CSS:** rótulo `filter-panel__label`; campo `filter-panel__operator`, lista `filter-panel__operator-panel`;
  com 32px de altura, a mesma dos campos de Código e Código do insumo (regras próprias, abaixo em CSS)
- **Comportamento:** ao marcar ou desmarcar, emite o filtro inteiro.
- **Regras:** opções Ativo e Inativo, nessa ordem, nenhuma marcada no início. O campo mostra os
  status escolhidos separados por vírgula, na ordem em que foram marcados. Nada marcado não filtra.

#### Código do insumo
- **Tag:** `iclass.generic.label.supply-code` (rótulo)
- **Componente:** operador em `p-dropdown`; valor em `pInputText`
- **CSS:** os mesmos de Código
- **Comportamento:** ao mudar o operador ou digitar, emite o filtro inteiro.
- **Regras:** compara os códigos dos insumos sugeridos do conjunto. Basta um insumo atender ao
  filtro; com o operador Diferente, nenhum insumo do conjunto pode atender ao valor (ou seja,
  todos precisam ser diferentes).

#### Linha "Filtros selecionados", chips e "Limpar filtros"
- **Tag:** `portal.generic.label.selected-filters`; botão `portal.generic.label.clean-filters`
- **Componente:** `p-chip` removível (ícone `pi pi-times-circle`); `p-button`
- **CSS:** os mesmos de `app-suggested-supply-filter.md` › Linha "Filtros selecionados", chips e "Limpar filtros"
- **Comportamento:** remover um chip limpa aquele filtro; "Limpar filtros" limpa todos.
- **Regras:** chips na ordem Código, Código do insumo e Status. Os de texto seguem o formato do
  filtro da lista (ver `../list/app-so-type-filter.md` › Chip de filtro); o de Status mostra
  "Status:" e os status escolhidos separados por vírgula. Os filtros preenchidos se combinam com E.

### Layout
**Parte Painel (`div-filter`):** uma linha de 3 colunas (`grid`, cada filtro em `col-4 flex flex-column gap-1`
(PrimeFlex)): Código, Status e Código do insumo.

**Parte Chips:** a mesma linha do filtro da lista (ver `../list/app-so-type-filter.md` › Layout).

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Fechado | Painel fechado e nenhum filtro preenchido | Nada |
| Aberto | Botão "Filtros" do lugar ligado | Parte Painel com os três filtros |
| Com filtros selecionados | Algum filtro preenchido | Parte Chips |
| Fechado com filtros | Painel fechado e algum filtro preenchido | Só a parte Chips |
| Preenchido não aplicado | Filtro alterado depois do último "Atualizar" | Painel e chips com o filtro em edição; a lista continua com o filtro aplicado |

### CSS
| Classe      | Definição |
| ----------- | --------- |
| :host       | display: block; |
| :host:empty | display: none; |
| :host ::ng-deep .filter-panel__operator .p-multiselect | height: 32px;<br>align-items: center;<br>border: 1px solid #D9DCE1;<br>border-radius: 4px; |
| :host ::ng-deep .filter-panel__operator .p-multiselect .p-multiselect-label | padding: 0 8px;<br>font-size: 13px;<br>color: #1F2937; |
| :host ::ng-deep .filter-panel__operator .p-multiselect:not(.p-disabled):hover, :host ::ng-deep .filter-panel__operator .p-multiselect.p-focus | border-color: #3B82F6;<br>box-shadow: 0 0 0 3px #EFF6FF; |
