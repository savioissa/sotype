# app-suggested-supply-set-copy-panel

### Aplicação
Painel "Copiar de outro Tipo OS" da seção Conjunto de Insumos sugeridos. Abre dentro da seção,
acima da lista, ao escolher "Copiar de outro Tipo OS" no menu "Adicionar" de
`app-so-type-suggested-supply-sets`. Lista os outros Tipos OS que têm conjuntos de insumos
sugeridos vinculados; ao marcar um, abre a tabela com os conjuntos dele, para escolher quais
copiar. Copiar vincula ao Tipo OS atual os mesmos conjuntos (não cria cópias); conjuntos inativos
também podem ser copiados. O painel não grava nada: entrega os marcados ao pai.

### Componentização
| Componente                  | Tipo    | Onde é usado |
| --------------------------- | ------- | ------------ |
| `app-so-type-source-filter` | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-so-type-source-filter.md`) |
| `p-checkbox`                | Externo | Caixa de cada Tipo OS e de cada linha da tabela de conjuntos |
| `p-tag`                     | Externo | Etiqueta "Já vinculado" |
| `p-button`                  | Externo | Botões "Cancelar", "Copiar (n)", "Filtros" e "Atualizar" |
| `p-skeleton`                | Externo | Cards enquanto a lista carrega |
| `p-paginator`               | Externo | Paginação dos Tipos OS e de cada tabela |

### Entradas e saídas
| Nome        | Tipo    | Descrição |
| ----------- | ------- | --------- |
| `sources`   | Entrada | Os outros Tipos OS que têm pelo menos um conjunto vinculado (o atual não entra), cada um com código, resumo e os conjuntos vinculados. Obrigatória. Ao mudar, a lista volta para a página 1. |
| `linkedIds` | Entrada | Os conjuntos já vinculados ao Tipo OS atual. |
| `copy`      | Saída   | Emitida ao clicar em "Copiar (n)", com os conjuntos marcados. |
| `cancel`    | Saída   | Emitida ao clicar em "Cancelar". |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.select-so-types-to-copy`
- **CSS:** `t-title-sm m-0` (PrimeFlex); h3

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, emite `cancel` e o pai fecha o painel. Não pede confirmação, mesmo
  com conjuntos marcados.

#### Botão "Copiar (n)"
- **Tag:** `iclass.generic.label.copy-count`, com a quantidade de conjuntos marcados no parâmetro `{0}`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `copy` com os conjuntos marcados. O envio, o carregamento e
  os toasts são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:**
  - Habilitado com pelo menos um conjunto marcado. Sem tooltip quando desabilitado.
  - Conta conjuntos, não Tipos OS; um conjunto que está em dois Tipos OS marcados conta uma vez.
  - O que fica marcado em Tipos OS que saíram da lista por causa do filtro continua marcado e entra
    na cópia.
  - O que é salvo: o vínculo dos conjuntos marcados com o Tipo OS atual, sem criar conjuntos novos.

#### Botão "Filtros"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro dos Tipos OS (`app-so-type-source-filter`).
- **Regras:** fica na linha abaixo de "Cancelar" e "Copiar (n)". Com o painel aberto, o elemento
  que envolve o botão recebe `filter-toggle-active`, e o botão indica que está expandido (`aria-expanded`).

#### Botão "Atualizar"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, aplica o filtro em edição, volta para a página 1 e recarrega a
  lista (estado Carregando).
- **Regras:** fica na linha abaixo de "Cancelar" e "Copiar (n)", à direita de "Filtros". Não muda
  o que está marcado.

#### Card do Tipo OS de origem
Um por Tipo OS da página atual.

- **Tag:** rótulos `portal.generic.label.code` (Código) e `portal.generic.label.summary` (Resumo)
- **Componente:** `p-checkbox` (binária) à esquerda
- **CSS:** card `reg-card px-3 py-2`; linha `flex align-items-center gap-3`; campos
  `.copy-source__fields`, rótulo `card-label`, valor
  `card-input m-0 mt-1 white-space-nowrap overflow-hidden text-overflow-ellipsis` (truncado com
  reticências em uma linha)
- **Comportamento:**
  - Ao marcar o Tipo OS, abre a tabela com os conjuntos dele, todos marcados, exceto os já
    vinculados ao Tipo OS atual.
  - Ao desmarcar, fecha a tabela e desmarca os conjuntos dele, exceto os que também estão em outro
    Tipo OS ainda marcado.
- **Regras:**
  - Só aparecem Tipos OS com pelo menos um conjunto vinculado; Tipos OS sem conjuntos não entram
    na lista.
  - Resumo vazio exibe `--`. Nenhum Tipo OS começa marcado.
  - Os Tipos OS que atendem ao filtro aplicado, na ordem em que vêm.
- **Origem do dado:** `DTO:code` e `DTO:summary` de cada Tipo OS

#### Contador "Selecionados: x de y"
- **Tag:** `iclass.generic.label.selected-of-total`, com os conjuntos marcados em `{0}` e o total
  de conjuntos disponíveis em `{1}`
- **CSS:** `card-input flex-shrink-0 font-semibold` (PrimeFlex); à direita da linha do card
- **Regras:** só aparece com o Tipo OS marcado. Os conjuntos já vinculados ao Tipo OS atual não
  entram nem nos marcados nem no total.

#### Tabela de conjuntos do Tipo OS
- **Tag:** cabeçalhos, depois da coluna da caixa: `iclass.generic.label.supply-set` (Conjunto),
  `portal.generic.label.status` (Status), `iclass.generic.label.suggested-supplies` (Insumos
  sugeridos) e `iclass.generic.label.supplies-quantity` (Qtd. de insumos, alinhada à direita)
- **Componente:** `p-checkbox` (binária) em cada linha
- **CSS:** `.copy-table`; coluna da caixa `.copy-table__check`; linha já vinculada
  `.copy-table__row--linked`; coluna Qtd. de insumos `text-right` (PrimeFlex)
- **Comportamento:** a caixa de uma linha marca ou desmarca aquele conjunto, e o contador e o
  "Copiar (n)" atualizam a quantidade.
- **Regras:**
  - Só aparece com o Tipo OS marcado, abaixo da linha do card.
  - O cabeçalho não tem caixa para marcar todos: a coluna da caixa fica vazia no cabeçalho, e cada
    conjunto é marcado ou desmarcado na própria linha.
  - **Conjunto:** código do conjunto, com o ícone "Abrir" (`pi pi-window-maximize`,
    `.copy-table__icon`) ao lado, que abre o conjunto numa nova aba.
  - **Status:** o status em texto, sem etiqueta colorida: Ativo `portal.generic.label.active`,
    Inativo `portal.generic.label.inactive`.
  - **Insumos sugeridos:** os códigos dos insumos sugeridos do conjunto, separados por vírgula e espaço.
  - **Qtd. de insumos:** quantos insumos sugeridos o conjunto tem, em negrito.
  - Conjunto já vinculado ao Tipo OS atual: caixa desmarcada e desabilitada, texto cinza e a
    etiqueta "Já vinculado" (`p-tag` informativa, `iclass.generic.label.already-linked`) depois do código.
- **Origem do dado:** conjuntos vinculados a cada Tipo OS (`DTO:code`, `DTO:status` e os insumos
  sugeridos de cada conjunto)

#### Paginador da tabela
- **Componente:** `p-paginator`, com até 5 números de página
- **CSS:** contêiner `reduce-paginator-size mt-1` (PrimeFlex); paginador `bg-transparent`
  (PrimeFlex); alinhado à direita
- **Comportamento:** ao trocar de página, mostra as linhas daquela página; o que está marcado não muda.
- **Regras:** 5 linhas por página; só aparece com mais de 5 conjuntos; cada Tipo OS guarda a
  própria página.

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty`
- **Regras:** nenhum Tipo OS atende ao filtro aplicado.

#### Paginador dos Tipos OS
- **Componente:** `p-paginator`
- **CSS:** contêiner `reduce-paginator-size mt-2` (PrimeFlex); paginador `bg-transparent`
  (PrimeFlex); alinhado à direita
- **Comportamento:** ao trocar de página, mostra os cards daquela página; o que está marcado não muda.
- **Regras:** 3 Tipos OS por página; só aparece com mais de 3; volta para a página 1 no "Atualizar"
  e quando `sources` muda.

### Layout
Um quadro de fundo azul-claro e borda azul (`.selection-panel`), em coluna:

1. **Cabeçalho (`flex align-items-center justify-content-between gap-3 mb-3` (PrimeFlex)):** título
   à esquerda; "Cancelar" e "Copiar (n)" à direita (`flex gap-2` (PrimeFlex)).
2. **Linha de "Filtros" e "Atualizar"**, abaixo do cabeçalho, alinhados à direita
   (`flex justify-content-end gap-2 mb-2` (PrimeFlex)).
3. **Filtro:** painel (quando aberto) e chips (`flex flex-column gap-2 mb-2` (PrimeFlex)).
4. **Lista** de cards de Tipo OS (`flex flex-column gap-2` (PrimeFlex)). Cada card tem uma linha
   (caixa, Código e Resumo em duas colunas iguais e, à direita, o contador) e, quando marcado, a
   tabela de conjuntos e o paginador da tabela abaixo dela.
5. **Paginador dos Tipos OS**, à direita.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.5rem` de altura (cantos de 10px) no lugar dos cards; sem paginador |
| Com resultados | Há Tipos OS com conjuntos que atendem ao filtro | Cards dos Tipos OS e, com mais de 3, o paginador |
| Sem resultado | Nenhum Tipo OS atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Tipo OS marcado | Caixa do Tipo OS marcada | Contador e tabela com os conjuntos disponíveis marcados |
| Item já vinculado | Conjunto da tabela já vinculado ao Tipo OS atual | Linha cinza, caixa desabilitada e "Já vinculado" |
| Com seleção | Pelo menos um conjunto marcado | "Copiar (n)" habilitado, com a quantidade |
| Erro | A carga dos Tipos OS falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
O quadro e a tabela usam estas classes; o restante usa classes do produto (`reg-card`,
`card-label`, `card-input`, `req-empty`, `t-title-sm`, `btn--*`, `header-btn`,
`filter-toggle-active`, `reduce-paginator-size`) e do PrimeFlex, citadas em cada elemento.

| Classe                         | Definição |
| ------------------------------ | --------- |
| .selection-panel               | padding: 0.75rem 1rem 1rem;<br>border: 1px solid #89B4FA;<br>border-radius: 10px;<br>background: #F5F9FF; |
| .copy-source__fields           | flex: 1;<br>min-width: 0;<br>margin: 0;<br>display: grid;<br>grid-template-columns: repeat(2, minmax(0, 1fr));<br>gap: 1rem; |
| .copy-source__fields dd        | margin: 0.125rem 0 0;<br>overflow: hidden;<br>text-overflow: ellipsis;<br>white-space: nowrap; |
| .copy-table                    | width: 100%;<br>margin-top: 0.75rem;<br>border-collapse: collapse;<br>border: 1px solid var(--surface-border);<br>border-radius: 6px;<br>font-size: 0.8125rem; |
| .copy-table th                 | padding: 0.375rem 0.5rem;<br>background: var(--surface-ground);<br>font-weight: 400;<br>color: var(--text-color-secondary);<br>text-align: left; |
| .copy-table td                 | padding: 0.375rem 0.5rem;<br>border-top: 1px solid var(--surface-border); |
| .copy-table__check             | width: 2.25rem; |
| .copy-table__icon              | font-size: 0.75rem;<br>margin: 0 0.25rem; |
| .copy-table__row--linked td    | color: var(--text-color-secondary); |
