# app-suggested-supply-copy-panel

### Aplicação
Painel "Copiar de outro Tipo OS" da seção Insumos sugeridos. Abre dentro da seção, acima da
lista, ao escolher "Copiar de outro Tipo OS" no menu "Adicionar" de
`app-so-type-suggested-supplies`. Lista os outros Tipos OS; ao marcar um, abre a tabela com os
insumos sugeridos dele, para escolher quais copiar. Copiar vincula ao Tipo OS atual os mesmos
insumos sugeridos (não cria cópias). O painel não grava nada: entrega os marcados ao pai.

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
| `sources`   | Entrada | Os outros Tipos OS (o atual não entra), cada um com código, resumo e os insumos sugeridos vinculados. Obrigatória. Ao mudar, a lista volta para a página 1. |
| `linkedIds` | Entrada | Os insumos sugeridos já vinculados ao Tipo OS atual. |
| `copy`      | Saída   | Emitida ao clicar em "Copiar (n)", com os insumos sugeridos marcados. |
| `cancel`    | Saída   | Emitida ao clicar em "Cancelar". |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.select-so-types-to-copy`
- **CSS:** `.selection-panel__header h3`; h3

#### Botões "Filtros", "Atualizar" e "Cancelar"
- **Regras:** iguais aos do painel de vincular (ver `app-suggested-supply-link-panel.md` › Botão
  "Filtros", Botão "Atualizar" e Botão "Cancelar"). O "Atualizar" aplica o filtro de Tipos OS e
  não muda o que está marcado.

#### Botão "Copiar (n)"
- **Tag:** `iclass.generic.label.copy-count`, com a quantidade de insumos sugeridos marcados no parâmetro `{0}`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `copy` com os insumos sugeridos marcados. O envio, o
  carregamento e os toasts são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:**
  - Habilitado com pelo menos um insumo sugerido marcado. Sem tooltip quando desabilitado.
  - Conta insumos sugeridos, não Tipos OS; um insumo sugerido que está em dois Tipos OS marcados
    conta uma vez.
  - O que fica marcado em Tipos OS que saíram da lista por causa do filtro continua marcado e entra
    na cópia.
  - O que é salvo: o vínculo dos insumos sugeridos marcados com o Tipo OS atual.

#### Card do Tipo OS de origem
Um por Tipo OS da página atual.

- **Tag:** rótulos `portal.generic.label.code` e `portal.generic.label.summary`
- **Componente:** `p-checkbox` (binária) à esquerda
- **CSS:** `.copy-source reg-card`; linha `.copy-source__row`; campos `.copy-source__fields`, rótulo
  `card-label`, valor `card-input`, truncado com reticências em uma linha
- **Comportamento:**
  - Ao marcar o Tipo OS, abre a tabela com os insumos sugeridos dele, todos marcados, exceto os já
    vinculados ao Tipo OS atual.
  - Ao desmarcar, fecha a tabela e desmarca os insumos sugeridos dele, exceto os que também estão
    em outro Tipo OS ainda marcado.
- **Regras:** resumo vazio exibe `--`. Nenhum Tipo OS começa marcado.
- **Origem do dado:** `DTO:code` e `DTO:summary` de cada Tipo OS

#### Contador "Selecionados: x de y"
- **Tag:** `iclass.generic.label.selected-of-total`, com os marcados em `{0}` e o total disponível em `{1}`
- **CSS:** `card-input .copy-source__counter`; em negrito, à direita da linha do card
- **Regras:** só aparece com o Tipo OS marcado e com pelo menos um insumo sugerido. Os já
  vinculados ao Tipo OS atual não entram nem nos marcados nem no total.

#### Tabela de insumos sugeridos do Tipo OS
- **Tag:** cabeçalhos `iclass.generic.label.suggested-supply`, `portal.generic.label.type`,
  `portal.generic.label.code`, `iclass.generic.label.supply-description`, `iclass.generic.label.lower-quantity-short`,
  `iclass.generic.label.upper-quantity-short` e `iclass.generic.label.suggested-quantity-short`, nessa ordem, depois da coluna da caixa
- **Componente:** `p-checkbox` no cabeçalho e em cada linha
- **CSS:** `.copy-table`; caixa `.copy-table__check`; números `.copy-table__number`; linha já vinculada `.copy-table__row--linked`
- **Comportamento:**
  - A caixa de uma linha marca ou desmarca aquele insumo sugerido.
  - A caixa do cabeçalho marca ou desmarca todos os disponíveis do Tipo OS, em todas as páginas da
    tabela; fica marcada quando todos os disponíveis estão marcados.
- **Regras:**
  - Só aparece com o Tipo OS marcado e com pelo menos um insumo sugerido, abaixo da linha do card.
  - As colunas, o tipo do insumo, a descrição com unidade e o formato das quantidades são os de
    `app-suggested-supply-table.md` › Linha de insumo sugerido. O código do insumo sugerido tem ao
    lado o ícone "Abrir" (`pi pi-window-maximize`, `.copy-table__icon`), que abre o insumo
    sugerido numa nova aba.
  - Insumo sugerido já vinculado ao Tipo OS atual: caixa desmarcada e desabilitada, texto cinza e a
    etiqueta "Já vinculado" (`p-tag` informativa, `iclass.generic.label.already-linked`) depois do código.
  - Com todos já vinculados, a caixa do cabeçalho fica desabilitada.
- **Origem do dado:** insumos sugeridos vinculados a cada Tipo OS

#### Paginador da tabela
- **Componente:** `p-paginator`, com até 5 números de página
- **CSS:** `.copy-table__paginator`; alinhado à direita, fundo transparente
- **Comportamento:** ao trocar de página, mostra as linhas daquela página; o que está marcado não muda.
- **Regras:** 5 linhas por página; só aparece com mais de 5; cada Tipo OS guarda a própria página.

#### Mensagem de Tipo OS sem insumos
- **Tag:** `iclass.generic.label.so-type-without-suggested-supplies`
- **CSS:** `.copy-source__empty`; texto pequeno e cinza, alinhado ao texto do card
- **Regras:** aparece no lugar da tabela quando o Tipo OS marcado não tem insumos sugeridos.

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty`
- **Regras:** nenhum Tipo OS atende ao filtro aplicado.

#### Paginador dos Tipos OS
- **Regras:** igual ao paginador do painel de vincular (ver `app-suggested-supply-link-panel.md` › Paginador).

### Layout
O mesmo quadro do painel de vincular (ver `app-suggested-supply-link-panel.md` › Layout), com o
título deste painel e "Copiar (n)" no lugar de "Vincular (n)": "Cancelar" e "Copiar (n)" no
cabeçalho, e "Filtros" e "Atualizar" na linha abaixo, alinhados à direita. Cada card de Tipo OS tem uma linha
(caixa, Código e Resumo em duas colunas iguais e, à direita, o contador) e, quando marcado, a
tabela e o paginador da tabela abaixo dela.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.5rem` de altura (cantos de 6px) no lugar dos cards; sem paginador |
| Com resultados | Há Tipos OS que atendem ao filtro | Cards dos Tipos OS e, com mais de 3, o paginador |
| Sem resultado | Nenhum Tipo OS atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Tipo OS marcado | Caixa do Tipo OS marcada | Contador e tabela com os disponíveis marcados |
| Tipo OS marcado sem insumos | O Tipo OS marcado não tem insumos sugeridos | `iclass.generic.label.so-type-without-suggested-supplies`, sem contador nem tabela |
| Item já vinculado | Insumo sugerido da tabela já vinculado ao Tipo OS atual | Linha cinza, caixa desabilitada e "Já vinculado" |
| Erro | A carga dos Tipos OS falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
Usa as classes do quadro de seleção (ver `app-suggested-supply-link-panel.md` › CSS) e estas,
compartilhadas com `app-suggested-supply-set-copy-panel`:

| Classe                         | Definição |
| ------------------------------ | --------- |
| .copy-source                   | padding: 0.5rem 0.75rem; |
| .copy-source__row              | display: flex;<br>align-items: center;<br>gap: 1rem; |
| .copy-source__fields           | flex: 1;<br>min-width: 0;<br>margin: 0;<br>display: grid;<br>grid-template-columns: repeat(2, minmax(0, 1fr));<br>gap: 1rem; |
| .copy-source__fields dd        | margin: 0.125rem 0 0;<br>overflow: hidden;<br>text-overflow: ellipsis;<br>white-space: nowrap; |
| .copy-source__empty            | margin: 0.5rem 0 0.25rem 2.5rem;<br>font-size: 0.8125rem;<br>color: var(--text-color-secondary); |
| .copy-table                    | width: 100%;<br>margin-top: 0.75rem;<br>border-collapse: collapse;<br>border: 1px solid var(--surface-border);<br>border-radius: 6px;<br>font-size: 0.8125rem; |
| .copy-table th                 | padding: 0.375rem 0.5rem;<br>background: var(--surface-ground);<br>font-weight: 400;<br>color: var(--text-color-secondary);<br>text-align: left; |
| .copy-table td                 | padding: 0.375rem 0.5rem;<br>border-top: 1px solid var(--surface-border); |
| .copy-table__check             | width: 2.25rem; |
| .copy-table__number            | text-align: right !important; |
| .copy-table__icon              | font-size: 0.75rem;<br>margin: 0 0.25rem; |
| .copy-table__row--linked td    | color: var(--text-color-secondary); |
| .copy-source__counter          | flex-shrink: 0;<br>font-weight: 600; |
| :host ::ng-deep .copy-table__paginator | justify-content: flex-end;<br>padding: 4px 0 0;<br>background: transparent; |
