# app-so-type-source-filter

### Aplicação
Filtro dos Tipos OS de origem nos painéis "Copiar de outro Tipo OS": o de insumos sugeridos
(`app-suggested-supply-copy-panel`) e o de conjuntos (`app-suggested-supply-set-copy-panel`). Cada
painel usa duas instâncias, uma para o painel e outra para os chips. O filtro só edita os
valores; quem o aplica é o "Atualizar" do painel.

### Componentização
| Componente   | Tipo    | Onde é usado |
| ------------ | ------- | ------------ |
| `p-dropdown` | Externo | Operador de cada filtro (parte Painel) |
| `p-chip`     | Externo | Um chip por filtro preenchido (parte Chips) |
| `p-button`   | Externo | Botão "Limpar filtros" (parte Chips) |

### Entradas e saídas
| Nome           | Tipo    | Descrição |
| -------------- | ------- | --------- |
| `filtro`       | Entrada | O filtro em edição: Código e Resumo. Obrigatória. Padrão: vazios, com Contém. |
| `parte`        | Entrada | `painel` (campos) ou `chips` (Filtros selecionados). Padrão: `painel`. |
| `filtroChange` | Saída   | Emitida a cada alteração, com o filtro inteiro. |

### Elementos

#### Filtros de texto: Código e Resumo
- **Tag:** `portal.generic.label.code` (Código); `portal.generic.label.summary` (Resumo)
- **Componente:** operador em `p-dropdown`; valor em `pInputText`
- **CSS:** os mesmos dos filtros de texto de `app-suggested-supply-filter.md`
- **Comportamento:** ao mudar o operador ou digitar, emite o filtro inteiro.
- **Regras:** comparam o código e o resumo do Tipo OS de origem. Operadores, forma de comparar e
  formato do chip: os do filtro da lista (ver `../list/app-so-type-filter.md` › Filtros de texto:
  Código e Resumo). Os dois se combinam com E.

#### Linha "Filtros selecionados", chips e "Limpar filtros"
- **Tag:** `portal.generic.label.selected-filters`; botão `portal.generic.label.clean-filters`
- **Componente:** `p-chip` removível (ícone `pi pi-times-circle`); `p-button`
- **CSS:** os mesmos de `app-suggested-supply-filter.md` › Linha "Filtros selecionados", chips e "Limpar filtros"
- **Comportamento:** remover um chip limpa aquele filtro; "Limpar filtros" limpa os dois.

### Layout
**Parte Painel (`div-filter`):** uma linha de 2 colunas (`grid`, cada filtro em `col-6 flex flex-column gap-1`
(PrimeFlex)): Código e Resumo.

**Parte Chips:** a mesma linha do filtro da lista (ver `../list/app-so-type-filter.md` › Layout).

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Fechado | Painel fechado e nenhum filtro preenchido | Nada |
| Aberto | Botão "Filtros" do painel ligado | Parte Painel com Código e Resumo |
| Com filtros selecionados | Algum filtro preenchido | Parte Chips |
| Fechado com filtros | Painel fechado e algum filtro preenchido | Só a parte Chips |
| Preenchido não aplicado | Filtro alterado depois do último "Atualizar" | Painel e chips com o filtro em edição; a lista continua com o filtro aplicado |

### CSS
| Classe      | Definição |
| ----------- | --------- |
| :host       | display: block; |
| :host:empty | display: none; |
