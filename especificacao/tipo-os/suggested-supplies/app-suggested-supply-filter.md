# app-suggested-supply-filter

### Aplicação
Filtro de insumos sugeridos. É usado em três lugares, sempre com duas instâncias (uma para o
painel e outra para os chips):

- seção Insumos sugeridos de `app-so-type-suggested-supplies`;
- painel de vincular insumo sugerido (`app-suggested-supply-link-panel`);
- lista de insumos sugeridos do novo conjunto (`app-suggested-supply-set-new`).

O filtro só edita os valores. Quem o aplica é o botão "Atualizar" de cada um desses lugares.

### Componentização
| Componente   | Tipo    | Onde é usado |
| ------------ | ------- | ------------ |
| `p-dropdown` | Externo | Operador de cada filtro (parte Painel) |
| `p-chip`     | Externo | Um chip por filtro preenchido (parte Chips) |
| `p-button`   | Externo | Botão "Limpar filtros" (parte Chips) |

### Entradas e saídas
| Nome           | Tipo    | Descrição |
| -------------- | ------- | --------- |
| `filtro`       | Entrada | O filtro em edição, com os seis campos. Obrigatória. Padrão: todos vazios, com Contém. |
| `parte`        | Entrada | `painel` (campos) ou `chips` (Filtros selecionados). Padrão: `painel`. |
| `filtroChange` | Saída   | Emitida a cada alteração, com o filtro inteiro. |

### Elementos

#### Filtros de texto
Seis filtros, nesta ordem, cada um com o rótulo acima de um operador e um campo de texto:

| Filtro                           | Tag do rótulo                                 | O que compara                                                                                                                                                     |
| -------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Código do insumo                 | `iclass.generic.label.supply-code`            | Código do insumo sugerido                                                                                                                                         |
| Código do material               | `iclass.generic.label.material-code`          | Código do material; insumo que não é material conta como texto vazio                                                                                              |
| Descrição do material            | `iclass.generic.label.material-description`   | Descrição do material; insumo que não é material conta como texto vazio                                                                                           |
| Código do equipamento            | `iclass.generic.label.model-code`             | Código do equipamento; insumo que não é equipamento conta como texto vazio                                                                                        |
| Descrição do equipamento         | `iclass.generic.label.model-description`      | Descrição do equipamento; insumo que não é equipamento conta como texto vazio                                                                                     |
| Descrição do tipo de equipamento | `iclass.generic.label.model-type-description` | Descrição do tipo de equipamento, quando o insumo é um tipo de equipamento, ou a do tipo do equipamento, quando é um equipamento; material conta como texto vazio |

- **Componente:** operador em `p-dropdown` (lista anexada ao `body`); valor em `pInputText`, sem
  preenchimento automático do navegador
- **CSS:** rótulo `filter-panel__label`; operador `filter-panel__operator w-8rem flex-shrink-0`
  (PrimeFlex), lista `filter-panel__operator-panel`; valor `filter-panel__input flex-1 min-w-0` (PrimeFlex)
- **Comportamento:** ao mudar o operador ou digitar, emite o filtro inteiro (`filtroChange`).
- **Regras:**
  - Operadores, ordem, valor inicial, símbolos no chip e forma de comparar: os mesmos do filtro da
    lista (ver `../list/app-so-type-filter.md` › Filtros de texto: Código e Resumo).
  - Como o campo que o insumo não tem conta como texto vazio, um filtro de material com Contém só
    encontra materiais, e um com Diferente encontra também os que não são material.
  - Os filtros preenchidos se combinam com E.

#### Linha "Filtros selecionados", chips e "Limpar filtros"
- **Tag:** `portal.generic.label.selected-filters`; botão `portal.generic.label.clean-filters`
- **Componente:** `p-chip` removível (ícone `pi pi-times-circle`); `p-button`
- **CSS:** `filter-label`; chips `chips-container`; botão `customer-portal-button-negative flex-shrink-0` (PrimeFlex)
- **Comportamento:** remover um chip limpa aquele filtro; "Limpar filtros" limpa todos. Os dois
  emitem o filtro inteiro.
- **Regras:** um chip por filtro preenchido, na ordem do painel, no formato dos filtros de texto da
  lista (ver `../list/app-so-type-filter.md` › Chip de filtro). Sem nenhum filtro preenchido, a
  parte Chips não ocupa espaço.

### Layout
**Parte Painel (`div-filter`):** grade de 3 colunas (`grid`, cada filtro em `col-4 flex flex-column gap-1`
(PrimeFlex)), em duas linhas: Código do insumo, Código do material e Descrição do material; depois
Código do equipamento, Descrição do equipamento e Descrição do tipo de equipamento.

**Parte Chips:** a mesma linha do filtro da lista (ver `../list/app-so-type-filter.md` › Layout).

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Fechado | Painel fechado e nenhum filtro preenchido | Nada |
| Aberto | Botão "Filtros" do lugar ligado | Parte Painel com os seis filtros |
| Com filtros selecionados | Algum filtro preenchido | Parte Chips |
| Fechado com filtros | Painel fechado e algum filtro preenchido | Só a parte Chips |
| Preenchido não aplicado | Filtro alterado depois do último "Atualizar" | Painel e chips com o filtro em edição; a lista continua com o filtro aplicado |

### CSS
| Classe      | Definição |
| ----------- | --------- |
| :host       | display: block; |
| :host:empty | display: none; |
