# app-suggested-supply-set-copy-panel

### Aplicação
Painel "Copiar de outro Tipo OS" da seção Conjunto de Insumos sugeridos. Abre dentro da seção,
acima da lista, ao escolher "Copiar de outro Tipo OS" no menu "Adicionar" de
`app-so-type-suggested-supply-sets`. Funciona como o painel de copiar insumos sugeridos (ver
`app-suggested-supply-copy-panel.md`), mas a tabela de cada Tipo OS lista os conjuntos dele.
Copiar vincula ao Tipo OS atual os mesmos conjuntos (não cria cópias); conjuntos inativos também
podem ser copiados.

### Componentização
| Componente                  | Tipo    | Onde é usado |
| --------------------------- | ------- | ------------ |
| `app-so-type-source-filter` | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-so-type-source-filter.md`) |
| `p-checkbox`                | Externo | Caixa de cada Tipo OS, do cabeçalho da tabela e de cada linha |
| `p-tag`                     | Externo | Etiqueta "Já vinculado" |
| `p-button`                  | Externo | Botões "Filtros", "Atualizar", "Cancelar" e "Copiar (n)" |
| `p-skeleton`                | Externo | Cards enquanto a lista carrega |
| `p-paginator`               | Externo | Paginação dos Tipos OS e de cada tabela |

### Entradas e saídas
| Nome        | Tipo    | Descrição |
| ----------- | ------- | --------- |
| `sources`   | Entrada | Os outros Tipos OS (o atual não entra), cada um com código, resumo e os conjuntos vinculados. Obrigatória. Ao mudar, a lista volta para a página 1. |
| `linkedIds` | Entrada | Os conjuntos já vinculados ao Tipo OS atual. |
| `copy`      | Saída   | Emitida ao clicar em "Copiar (n)", com os conjuntos marcados. |
| `cancel`    | Saída   | Emitida ao clicar em "Cancelar". |

### Elementos

#### Título, botões "Filtros", "Atualizar" e "Cancelar", card do Tipo OS, contador, paginadores e mensagem de sem resultado
- **Regras:** iguais aos de `app-suggested-supply-copy-panel.md`, trocando insumos sugeridos por
  conjuntos: marcar o Tipo OS marca os conjuntos dele que ainda não estão vinculados; o contador
  "Selecionados: x de y" conta conjuntos disponíveis.

#### Botão "Copiar (n)"
- **Tag:** `iclass.generic.label.copy-count`, com a quantidade de conjuntos marcados no parâmetro `{0}`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `copy` com os conjuntos marcados. O envio, o carregamento e
  os toasts são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:** segue as mesmas regras do "Copiar (n)" de insumos sugeridos (ver
  `app-suggested-supply-copy-panel.md` › Botão "Copiar (n)"), trocando insumos sugeridos por
  conjuntos.

#### Tabela de conjuntos do Tipo OS
- **Tag:** cabeçalhos, depois da coluna da caixa: `iclass.generic.label.supply-set` (Conjunto),
  `portal.generic.label.status` (Status), `iclass.generic.label.suggested-supplies` (Insumos
  sugeridos) e `iclass.generic.label.supplies-quantity` (Qtd. de insumos, alinhada à direita)
- **Componente:** `p-checkbox` no cabeçalho e em cada linha
- **CSS:** as classes `.copy-table*` (ver `app-suggested-supply-copy-panel.md` › CSS)
- **Comportamento:** as caixas funcionam como na tabela de insumos sugeridos (ver
  `app-suggested-supply-copy-panel.md` › Tabela de insumos sugeridos do Tipo OS).
- **Regras:**
  - **Conjunto:** código do conjunto, com o ícone "Abrir" (`pi pi-window-maximize`,
    `.copy-table__icon`) ao lado, que abre o conjunto numa nova aba.
  - **Status:** a tag do status, em texto, sem etiqueta colorida (ver `app-suggested-supply-set-card.md` › Status).
  - **Insumos sugeridos:** os códigos dos insumos sugeridos do conjunto, separados por vírgula.
  - **Qtd. de insumos:** quantos insumos sugeridos o conjunto tem, em negrito.
  - Conjunto já vinculado ao Tipo OS atual: caixa desmarcada e desabilitada, texto cinza e a
    etiqueta "Já vinculado" (`iclass.generic.label.already-linked`) depois do código.
  - 5 linhas por página, com o paginador da tabela.
- **Origem do dado:** conjuntos vinculados a cada Tipo OS

#### Mensagem de Tipo OS sem conjuntos
- **Tag:** `iclass.generic.label.so-type-without-supply-sets`
- **CSS:** `card-label mt-2 mb-1 ml-5` (PrimeFlex)
- **Regras:** aparece no lugar da tabela quando o Tipo OS marcado não tem conjuntos.

### Layout
O mesmo layout de `app-suggested-supply-copy-panel.md` › Layout.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.5rem` de altura (cantos de 10px) no lugar dos cards; sem paginador |
| Com resultados | Há Tipos OS que atendem ao filtro | Cards dos Tipos OS e, com mais de 3, o paginador |
| Sem resultado | Nenhum Tipo OS atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Tipo OS marcado | Caixa do Tipo OS marcada | Contador e tabela com os disponíveis marcados |
| Tipo OS marcado sem conjuntos | O Tipo OS marcado não tem conjuntos | `iclass.generic.label.so-type-without-supply-sets`, sem contador nem tabela |
| Item já vinculado | Conjunto da tabela já vinculado ao Tipo OS atual | Linha cinza, caixa desabilitada e "Já vinculado" |
| Erro | A carga dos Tipos OS falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
Usa `.selection-panel` (ver `app-suggested-supply-link-panel.md` › CSS) e, na tabela, `.copy-table`,
`.copy-table th`, `.copy-table td`, `.copy-table__check`, `.copy-table__icon` e
`.copy-table__row--linked td` (ver `app-suggested-supply-copy-panel.md` › CSS). O restante usa classes
do produto e do PrimeFlex, diferente do painel de copiar insumos sugeridos:

- cabeçalho `flex align-items-center justify-content-between gap-3 mb-3`, título `t-title-sm m-0` e
  botões `flex gap-2`;
- lista `flex flex-column gap-2`;
- card do Tipo OS `reg-card px-3 py-2`, com a linha em `flex align-items-center gap-3`, Código e Resumo
  em `card-input m-0 mt-1 white-space-nowrap overflow-hidden text-overflow-ellipsis` e o contador em
  `card-input flex-shrink-0 font-semibold`;
- colunas numéricas da tabela `text-right`;
- paginadores da tabela e dos Tipos OS dentro de `reduce-paginator-size` (`mt-1` e `mt-2`), com o
  paginador `bg-transparent`.
