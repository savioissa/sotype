# app-so-type-filter

### Aplicação
Filtro da lista de Tipos OS. Tem duas partes, e a página usa uma instância de cada:

- **Painel:** os campos de filtro. Aparece abaixo do cabeçalho quando o botão "Filtros" de
  `app-so-type-list` está ligado.
- **Chips:** a linha "Filtros selecionados". Aparece sempre que há algum filtro preenchido, com
  o painel aberto ou fechado.

O filtro só edita os valores. Quem aplica o filtro à lista é o botão "Atualizar" de
`app-so-type-list` (ver `../README.md` › Páginas › Lista › Fluxo entre os componentes).

### Componentização
| Componente      | Tipo    | Onde é usado |
| --------------- | ------- | ------------ |
| `p-dropdown`    | Externo | Operador de cada filtro de texto (parte Painel) |
| `p-multiSelect` | Externo | Filtros de escolha múltipla (parte Painel) |
| `p-chip`        | Externo | Um chip por filtro preenchido (parte Chips) |
| `p-button`      | Externo | Botão "Limpar filtros" (parte Chips) |

### Entradas e saídas
| Nome           | Tipo    | Descrição |
| -------------- | ------- | --------- |
| `filtro`       | Entrada | O filtro em edição, com todos os campos. Obrigatória. Padrão: todos os campos vazios e os operadores em Contém. |
| `parte`        | Entrada | Qual parte exibir: `painel` (campos) ou `chips` (Filtros selecionados). Padrão: `painel`. |
| `filtroChange` | Saída   | Emitida a cada alteração (campo, operador, chip removido ou Limpar filtros), com o filtro inteiro. |

### Elementos

#### Filtros de texto: Código e Resumo
Dois filtros iguais, nesta ordem, cada um com o rótulo acima de um operador e um campo de texto.

- **Tag:** `portal.generic.label.code` (Código); `portal.generic.label.summary` (Resumo)
- **Componente:** operador em `p-dropdown` (lista anexada ao `body`); valor em `pInputText`, sem
  preenchimento automático do navegador
- **CSS:** rótulo `filter-panel__label`; operador `filter-panel__operator w-8rem flex-shrink-0`
  (PrimeFlex), com a lista `filter-panel__operator-panel`; valor `filter-panel__input flex-1 min-w-0`
  (PrimeFlex)
- **Comportamento:** ao mudar o operador ou digitar, emite o filtro inteiro (`filtroChange`). A lista
  só muda no "Atualizar".
- **Regras:**
  - Operadores, nesta ordem, com Contém como valor inicial:

    | Operador     | Tag do operador                   | Símbolo no chip |
    | ------------ | --------------------------------- | --------------- |
    | Contém       | `iclass.generic.label.contains`   | `:`             |
    | Igual a      | `portal.generic.label.equal`      | `=`             |
    | Diferente    | `iclass.generic.label.different`  | `≠`             |
    | Começa com   | `iclass.generic.label.starts-with`| — (usa o nome do operador) |
    | Termina com  | `iclass.generic.label.ends-with`  | — (usa o nome do operador) |

  - A comparação ignora espaços nas pontas, maiúsculas e minúsculas e acentos.
  - Campo vazio, só com espaços, não filtra.

#### Filtros de escolha múltipla
Sete filtros, nesta ordem, depois dos de texto. Cada um tem o rótulo acima de uma lista de
escolha múltipla.

| Filtro             | Tag do rótulo                        | Opções |
| ------------------ | ------------------------------------ | ------ |
| Requer             | `iclass.generic.label.so-type-requires`       | Os 3 valores de Requer, com as tags da tabela de enum (ver `app-so-type-card.md` › Requer) |
| Tipo OS Tipo       | `iclass.generic.label.so-type-type`           | Os nomes de Tipo OS Tipo cadastrados |
| Tipo OS Descrição  | `iclass.generic.label.so-type-description`    | Os nomes de Tipo OS Descrição cadastrados |
| Tipo OS Tecnologia | `iclass.generic.label.so-type-technology`     | Os nomes de Tipo OS Tecnologia cadastrados |
| Tipo OS Detalhe    | `iclass.generic.label.so-type-detail`         | Os nomes de Tipo OS Detalhe cadastrados |
| Classe de OS       | `portal.generic.label.service-class` | Os nomes de Classe de OS cadastrados |
| Tipo de Classe OS  | `iclass.generic.label.so-class-type`     | Os 3 tipos de classe, com as tags da tabela de enum (ver `app-so-type-card.md` › Tipo de Classe OS) |

- **Componente:** `p-multiSelect`, largura total, lista anexada ao `body`
- **CSS:** rótulo `filter-panel__label`; campo `filter-panel__operator`, com a lista
  `filter-panel__operator-panel`
- **Comportamento:** ao marcar ou desmarcar uma opção, emite o filtro inteiro (`filtroChange`).
- **Regras:**
  - O campo mostra os valores escolhidos separados por vírgula, na ordem das opções; sem nenhum,
    fica em branco.
  - Com mais de 5 opções, a lista tem cabeçalho com busca pelo nome da opção; com 5 ou menos, não
    tem cabeçalho.
  - Nada escolhido não filtra. Com valores escolhidos, o Tipo OS precisa ter um deles; Tipo OS sem
    o valor (exibido `--`) não atende.

#### Linha "Filtros selecionados"
- **Tag:** `portal.generic.label.selected-filters`
- **CSS:** `filter-label`
- **Regras:** só existe na parte Chips e só aparece com pelo menos um filtro preenchido. Sem nenhum,
  o componente não ocupa espaço.

#### Chip de filtro
- **Componente:** `p-chip`, removível, com o ícone de remover `pi pi-times-circle`
- **CSS:** `chips-container`
- **Comportamento:** ao clicar no ícone de remover, limpa aquele filtro (texto volta a vazio com
  Contém; escolha múltipla volta a nada escolhido) e emite o filtro inteiro.
- **Regras:**
  - Um chip por filtro preenchido: primeiro os de texto, depois os de escolha múltipla, na ordem
    do painel.
  - Filtro de texto: rótulo, símbolo do operador (ou o nome do operador, quando não tem símbolo) e o
    valor sem espaços nas pontas. Ex.: "Código : 001", "Resumo Começa com Inst".
  - Escolha múltipla: rótulo, dois-pontos e os valores escolhidos separados por vírgula, na ordem
    das opções. Ex.: "Requer: Instalação, Desinstalação".

#### Botão "Limpar filtros"
- **Tag:** `portal.generic.label.clean-filters`
- **Componente:** `p-button`
- **CSS:** `customer-portal-button-negative flex-shrink-0` (PrimeFlex)
- **Comportamento:** ao clicar, volta todos os filtros ao valor inicial e emite o filtro inteiro.
- **Regras:** só existe na parte Chips, à direita da linha.

### Layout
**Parte Painel (`div-filter`):** grade de 4 colunas (`grid`, cada filtro em `col-3 flex flex-column gap-1`
(PrimeFlex)), com os 9 filtros na ordem: Código, Resumo, Requer, Tipo OS Tipo, Tipo OS Descrição,
Tipo OS Tecnologia, Tipo OS Detalhe, Classe de OS, Tipo de Classe OS. Nos de texto, o operador
(largura fixa) fica à esquerda do campo, que ocupa o resto (`flex gap-1` (PrimeFlex)).

**Parte Chips:** uma linha (`flex align-items-center justify-content-between gap-3` (PrimeFlex)):
à esquerda, "Filtros selecionados" e os chips, que quebram linha quando não cabem
(`flex align-items-center flex-wrap gap-2 min-w-0` (PrimeFlex)); à direita, "Limpar filtros".

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Fechado | Painel fechado e nenhum filtro preenchido | Nada (o componente não ocupa espaço) |
| Aberto | Botão "Filtros" ligado | Parte Painel com os 9 filtros |
| Com filtros selecionados | Algum filtro preenchido | Parte Chips com um chip por filtro e "Limpar filtros" |
| Fechado com filtros | Painel fechado e algum filtro preenchido | Só a parte Chips |
| Preenchido não aplicado | Filtro alterado depois do último "Atualizar" | Painel e chips mostram o filtro em edição; a lista continua com o filtro aplicado no último "Atualizar" |

### CSS
| Classe       | Definição |
| ------------ | --------- |
| :host        | display: block; |
| :host:empty  | display: none; |
