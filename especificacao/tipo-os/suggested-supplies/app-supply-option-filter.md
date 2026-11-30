# app-supply-option-filter

### Aplicação
Filtro da escolha do insumo (`app-supply-picker`), no "Novo Insumo Sugerido". Os campos mudam
com a aba escolhida no picker (Material, Equipamento ou Tipo de Equipamento), e todos são texto
com operador. O picker usa duas instâncias, uma para o painel e outra para os chips. O filtro só
edita os valores; quem o aplica é o "Atualizar" do picker.

### Componentização
| Componente   | Tipo    | Onde é usado |
| ------------ | ------- | ------------ |
| `p-dropdown` | Externo | Operador de cada filtro (parte Painel) |
| `p-chip`     | Externo | Um chip por filtro preenchido (parte Chips) |
| `p-button`   | Externo | Botão "Limpar filtros" (parte Chips) |

### Entradas e saídas
| Nome           | Tipo    | Descrição |
| -------------- | ------- | --------- |
| `fields`       | Entrada | Os campos da aba atual, na ordem do painel, cada um com a tag do rótulo. Obrigatória. |
| `filtro`       | Entrada | O filtro em edição da aba atual. Campo sem valor conta como vazio, com Contém. Obrigatória. |
| `parte`        | Entrada | `painel` (campos) ou `chips` (Filtros selecionados). Padrão: `painel`. |
| `filtroChange` | Saída   | Emitida a cada alteração, com o filtro inteiro da aba. |

### Elementos

#### Filtros de texto
Os campos que o picker entrega para cada aba, nesta ordem:

| Aba                 | Filtro                           | Tag do rótulo                                 |
| ------------------- | -------------------------------- | --------------------------------------------- |
| Material            | Código                           | `portal.generic.label.code`                   |
| Material            | Descrição                        | `iclass.generic.label.description`            |
| Material            | Unidade de medida                | `portal.generic.label.unit`                   |
| Material            | Categoria                        | `portal.generic.label.category`               |
| Equipamento         | Código                           | `portal.generic.label.code`                   |
| Equipamento         | Descrição                        | `iclass.generic.label.description`            |
| Equipamento         | Descrição do tipo de equipamento | `iclass.generic.label.model-type-description` |
| Tipo de Equipamento | Descrição                        | `iclass.generic.label.description`            |

- **Componente:** operador em `p-dropdown`; valor em `pInputText`
- **CSS:** os mesmos dos filtros de texto de `app-suggested-supply-filter.md`
- **Comportamento:** ao mudar o operador ou digitar, emite o filtro inteiro.
- **Regras:** cada filtro compara o campo de mesmo nome no card do insumo (ver
  `app-supply-option-card.md` › Campos do insumo); campo vazio do insumo (ex.: material sem
  categoria) conta como texto vazio. Operadores, forma de comparar e formato do chip: os do filtro
  da lista (ver `../list/app-so-type-filter.md` › Filtros de texto: Código e Resumo). Os
  preenchidos se combinam com E.

#### Linha "Filtros selecionados", chips e "Limpar filtros"
- **Tag:** `portal.generic.label.selected-filters`; botão `portal.generic.label.clean-filters`
- **Componente:** `p-chip` removível (ícone `pi pi-times-circle`); `p-button`
- **CSS:** os mesmos de `app-suggested-supply-filter.md` › Linha "Filtros selecionados", chips e "Limpar filtros"
- **Comportamento:** remover um chip limpa aquele filtro; "Limpar filtros" limpa todos os da aba.
- **Regras:** um chip por filtro preenchido da aba atual, na ordem do painel.

### Layout
**Parte Painel (`div-filter`):** uma linha em grade (`grid`), com o número de colunas conforme a
quantidade de campos: 4 campos em 4 colunas (`col-3`, Material), 3 em 3 (`col-4`, Equipamento) e
1 ou 2 em 2 (`col-6`, Tipo de Equipamento) (PrimeFlex).

**Parte Chips:** a mesma linha do filtro da lista (ver `../list/app-so-type-filter.md` › Layout).

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Fechado | Painel fechado e nenhum filtro preenchido na aba | Nada |
| Aberto | Botão "Filtros" do picker ligado | Parte Painel com os campos da aba |
| Com filtros selecionados | Algum filtro da aba preenchido | Parte Chips |
| Fechado com filtros | Painel fechado e algum filtro da aba preenchido | Só a parte Chips |
| Preenchido não aplicado | Filtro alterado depois do último "Atualizar" | Painel e chips com o filtro em edição; a lista continua com o filtro aplicado |

### CSS
| Classe      | Definição |
| ----------- | --------- |
| :host       | display: block; |
| :host:empty | display: none; |
