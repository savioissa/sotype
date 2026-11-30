# app-so-type-suggested-supply-sets

### Aplicação
Seção Conjunto de Insumos sugeridos da aba Insumos sugeridos, abaixo da seção Insumos
sugeridos, dentro de `app-so-type-suggested-supplies`. Lista os conjuntos vinculados ao Tipo OS,
com filtro e paginação, e tem o menu "Adicionar" com três ações: criar um conjunto, vincular
conjuntos existentes e copiar os de outro Tipo OS. Também desvincula conjuntos. É independente da
seção Insumos sugeridos: um insumo sugerido pode estar vinculado avulso e também dentro de um
conjunto vinculado.

### Componentização
| Componente                            | Tipo    | Onde é usado |
| ------------------------------------- | ------- | ------------ |
| `app-supply-section`                  | Interno | Moldura da seção, com o título, a quantidade e as ações (`app-supply-section.md`) |
| `app-suggested-supply-set-new`        | Interno | Painel "Novo Conjunto", quando escolhido no "Adicionar" (`app-suggested-supply-set-new.md`) |
| `app-suggested-supply-set-link-panel` | Interno | Painel de vincular conjunto, quando escolhido no "Adicionar" (`app-suggested-supply-set-link-panel.md`) |
| `app-suggested-supply-set-copy-panel` | Interno | Painel de copiar de outro Tipo OS, quando escolhido no "Adicionar" (`app-suggested-supply-set-copy-panel.md`) |
| `app-supply-set-filter`               | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-supply-set-filter.md`) |
| `app-suggested-supply-set-card`       | Interno | Um por conjunto vinculado da página atual (`app-suggested-supply-set-card.md`) |
| `p-button`                            | Externo | Botões "Adicionar", "Filtros" e "Atualizar" |
| `p-overlayPanel`                      | Externo | Menu do "Adicionar" |
| `p-skeleton`                          | Externo | Cards enquanto a lista carrega |
| `p-paginator`                         | Externo | Paginação |
| `p-confirmDialog`                     | Externo | Confirmação de desvincular, com 420px de largura, centralizada sobre a página |
| `p-toast`                             | Externo | Mensagens de sucesso e de erro. O `p-toast` fica na raiz da aplicação, no canto superior direito |

### Entradas e saídas
| Nome       | Tipo    | Descrição |
| ---------- | ------- | --------- |
| `soTypeId` | Entrada | Identificador do Tipo OS da home. Obrigatória. Ao mudar, fecha o painel aberto. |

### Elementos

#### Título da seção
- **Tag:** `iclass.generic.label.suggested-supply-sets`, com a quantidade de conjuntos vinculados entre parênteses
- **Componente:** `app-supply-section`
- **Regras:** a quantidade é a de todos os conjuntos vinculados, sem considerar o filtro.

#### Botão "Adicionar"
- **Tag:** `portal.generic.button.add`
- **Componente:** `p-button`
- **Ícone:** `pi pi-chevron-down`, à direita do texto
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, abre ou fecha o menu do "Adicionar", logo abaixo do botão.
- **Regras:** desabilitado enquanto um painel (Novo, Vincular ou Copiar) está aberto.

#### Menu do "Adicionar"
- **Tag:** "Novo Conjunto de Insumo sugerido" `iclass.generic.label.new-supply-set`; "Vincular
  Conjunto de insumo sugerido" `iclass.generic.label.link-supply-set`; "Copiar de outro Tipo OS"
  `iclass.generic.label.copy-from-so-type`
- **Componente:** `p-overlayPanel`
- **Ícone:** `pi pi-plus`, `pi pi-link` e `pi pi-copy`, à esquerda de cada item
- **CSS:** painel `.supply-sets-menu`; lista `.supply-sets-menu__list`; item `.supply-sets-menu__item`
- **Comportamento:** ao clicar num item, fecha o menu e abre o painel correspondente no topo do
  corpo da seção, acima do filtro e da lista.
- **Regras:** os três itens, nessa ordem. Um painel por vez.

#### Botões "Filtros" e "Atualizar"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter` e `pi pi-refresh`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** "Filtros" abre ou fecha o painel de filtro da seção; "Atualizar" aplica o
  filtro em edição, volta para a página 1 e recarrega a lista (estado Carregando).
- **Regras:** com o painel de filtro aberto, o elemento que envolve "Filtros" recebe
  `filter-toggle-active`, e o botão indica que está expandido (`aria-expanded`).

#### Lista de conjuntos
- **Componente:** `app-suggested-supply-set-card`, no modo vinculado, recolhido, um por conjunto da página atual
- **Regras:** os conjuntos vinculados que atendem ao filtro aplicado, na ordem em que foram vinculados.
- **Origem do dado:** conjuntos vinculados ao Tipo OS

#### Mensagens de lista vazia e de sem resultado
- **Tag:** `iclass.generic.label.no-supply-sets` (nenhum conjunto vinculado, ícone `pi pi-folder-open`);
  `portal.generic.results-not-found` (nenhum atende ao filtro, ícone `pi pi-search`)
- **CSS:** `req-empty`
- **Regras:** a mensagem de lista vazia não aparece enquanto um painel está aberto.

#### Paginador
- **Componente:** `p-paginator`, com até 5 números de página e os botões de primeira e última página
- **CSS:** contêiner `reduce-paginator-size`; paginador `bg-transparent` (PrimeFlex)
- **Comportamento:** ao trocar de página, mostra os cards daquela página.
- **Regras:** 3 por página, por decisão do time; só aparece com mais de 3; volta para a página 1
  no "Atualizar"; se a página atual ficar vazia (ex.: depois de desvincular o último conjunto
  dela), volta para a página anterior.

#### Confirmação de desvincular
- **Tag:** título `iclass.generic.label.unlink-supply-set-title`; texto `iclass.generic.label.confirm-unlinking`, genérico, sem nomear o conjunto (o mesmo da seção Insumos sugeridos); botões "Sim, desvincular" (`iclass.generic.button.yes-unlink`) e "Cancelar" (`portal.generic.button.cancel`)
- **Componente:** `p-confirmDialog`, com 420px de largura, centralizada sobre a página
- **CSS:** "Sim, desvincular" `btn--md btn--danger`; "Cancelar" `btn--md btn--secondary`; sem ícones nos botões
- **Comportamento:** "Sim, desvincular" desvincula (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes); "Cancelar", o X ou a tecla Esc fecham sem desvincular.
- **Regras:** abre quando um card emite `unlink`; o foco inicial fica em "Cancelar".

### Layout
A seção usa a moldura de `app-supply-section`. No cabeçalho, as ações, nesta ordem:
"Adicionar", "Filtros" e "Atualizar". No corpo, de cima para baixo: o painel aberto (Novo,
Vincular ou Copiar), o painel de filtro, os chips, a lista de cards (ou a mensagem) e o paginador.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 2 skeletons de `3.25rem` de altura (cantos de 10px) no lugar dos cards; sem paginador |
| Com conjuntos | Há conjuntos vinculados que atendem ao filtro | Cards e, com mais de 3, o paginador |
| Sem conjuntos | Nenhum conjunto vinculado | Ícone `pi pi-folder-open` e `iclass.generic.label.no-supply-sets` |
| Sem resultado | Há conjuntos vinculados, nenhum atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Painel aberto | Depois de escolher um item do "Adicionar" | O painel no topo do corpo; "Adicionar" desabilitado; a lista continua abaixo |
| Erro | A carga dos conjuntos falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
| Classe | Definição |
| ------ | --------- |
| :host | display: block; |
| :host ::ng-deep .supply-sets-menu .p-overlaypanel-content | padding: 0.25rem 0; |
| .supply-sets-menu__list | list-style: none;<br>margin: 0;<br>padding: 0; |
| .supply-sets-menu__item | display: flex;<br>align-items: center;<br>gap: 0.75rem;<br>width: 100%;<br>padding: 0.5rem 1rem;<br>border: none;<br>background: none;<br>font-family: 'Geist', sans-serif;<br>font-size: 13px;<br>color: #1F2937;<br>text-align: left;<br>cursor: pointer; |
| .supply-sets-menu__item:hover | background: #F1F2F4; |
