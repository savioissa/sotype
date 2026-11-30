# app-so-type-suggested-supplies

### Aplicação
Contêiner da aba Insumos sugeridos da home do Tipo OS (`/so-types/:id?tab=suggested-supplies`).
Tem duas seções, uma abaixo da outra: a seção Insumos sugeridos, que este componente também
controla, e a seção Conjunto de Insumos sugeridos (`app-so-type-suggested-supply-sets`). Na seção
Insumos sugeridos, lista os insumos sugeridos vinculados ao Tipo OS, com filtro e paginação, e
tem o menu "Adicionar" com três ações: criar um insumo sugerido, vincular existentes e copiar os
de outro Tipo OS. Também desvincula.

### Componentização
| Componente                          | Tipo    | Onde é usado |
| ----------------------------------- | ------- | ------------ |
| `app-supply-section`                | Interno | Moldura da seção Insumos sugeridos (`app-supply-section.md`) |
| `app-suggested-supply-new`          | Interno | Painel "Novo Insumo Sugerido", quando escolhido no "Adicionar" (`app-suggested-supply-new.md`) |
| `app-suggested-supply-link-panel`   | Interno | Painel de vincular insumo sugerido, quando escolhido no "Adicionar" (`app-suggested-supply-link-panel.md`) |
| `app-suggested-supply-copy-panel`   | Interno | Painel de copiar de outro Tipo OS, quando escolhido no "Adicionar" (`app-suggested-supply-copy-panel.md`) |
| `app-suggested-supply-filter`       | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-suggested-supply-filter.md`) |
| `app-suggested-supply-card`         | Interno | Um por insumo sugerido vinculado da página atual, no modo vinculado (`app-suggested-supply-card.md`) |
| `app-so-type-suggested-supply-sets` | Interno | Seção Conjunto de Insumos sugeridos, abaixo da seção Insumos sugeridos (`app-so-type-suggested-supply-sets.md`) |
| `p-button`                          | Externo | Botões "Adicionar", "Filtros" e "Atualizar" |
| `p-overlayPanel`                    | Externo | Menu do "Adicionar" |
| `p-skeleton`                        | Externo | Cards enquanto a lista carrega |
| `p-paginator`                       | Externo | Paginação |
| `p-confirmDialog`                   | Externo | Confirmação de desvincular e de descartar o novo insumo sugerido, com 420px de largura, centralizada sobre a página |
| `p-toast`                           | Externo | Mensagens de sucesso e de erro. O `p-toast` fica na raiz da aplicação, no canto superior direito |

### Entradas e saídas
| Nome       | Tipo    | Descrição |
| ---------- | ------- | --------- |
| `soTypeId` | Entrada | Identificador do Tipo OS da home. Obrigatória. Ao mudar, fecha o painel aberto. |

### Elementos

#### Título da seção
- **Tag:** `iclass.generic.label.suggested-supplies`, com a quantidade de insumos sugeridos vinculados entre parênteses
- **Componente:** `app-supply-section`
- **Regras:** a quantidade é a de todos os vinculados, sem considerar o filtro.

#### Botão "Adicionar"
- **Tag:** `portal.generic.button.add`
- **Componente:** `p-button`
- **Ícone:** `pi pi-chevron-down`, à direita do texto
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, abre ou fecha o menu do "Adicionar", logo abaixo do botão.
- **Regras:** desabilitado enquanto um painel (Novo, Vincular ou Copiar) está aberto.

#### Menu do "Adicionar"
- **Tag:** "Novo Insumo sugerido" `iclass.generic.label.new-suggested-supply`; "Vincular insumo
  sugerido" `iclass.generic.label.link-suggested-supply`; "Copiar de outro Tipo OS"
  `iclass.generic.label.copy-from-so-type`
- **Componente:** `p-overlayPanel`
- **Ícone:** `pi pi-plus`, `pi pi-link` e `pi pi-copy`, à esquerda de cada item
- **CSS:** painel `.suggested-supplies-menu`; lista `.suggested-supplies-menu__list`; item `.suggested-supplies-menu__item`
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

#### Lista de insumos sugeridos
- **Componente:** `app-suggested-supply-card`, no modo vinculado, um por insumo sugerido da página atual
- **Regras:** os insumos sugeridos vinculados que atendem ao filtro aplicado, na ordem em que foram vinculados.
- **Origem do dado:** insumos sugeridos vinculados ao Tipo OS

#### Mensagens de lista vazia e de sem resultado
- **Tag:** `iclass.generic.label.no-suggested-supplies` (nenhum insumo sugerido vinculado, ícone
  `pi pi-folder-open`); `portal.generic.results-not-found` (nenhum atende ao filtro, ícone `pi pi-search`)
- **CSS:** `req-empty`
- **Regras:** a mensagem de lista vazia não aparece enquanto um painel está aberto.

#### Paginador
- **Componente:** `p-paginator`, com até 5 números de página e os botões de primeira e última página
- **CSS:** contêiner `reduce-paginator-size`; paginador `bg-transparent` (PrimeFlex)
- **Comportamento:** ao trocar de página, mostra os cards daquela página.
- **Regras:** 3 por página, por decisão do time; só aparece com mais de 3; volta para a página 1
  no "Atualizar"; se a página atual ficar vazia (ex.: depois de desvincular o último insumo
  sugerido dela), volta para a página anterior.

#### Confirmação de desvincular
- **Tag:** título `iclass.generic.label.unlink-suggested-supply-title`; texto
  `iclass.generic.label.confirm-unlinking`, genérico, sem nomear o insumo sugerido (o mesmo da seção de conjuntos);
  botões "Sim, desvincular" (`iclass.generic.button.yes-unlink`) e "Cancelar" (`portal.generic.button.cancel`)
- **Componente:** `p-confirmDialog`
- **CSS:** "Sim, desvincular" `btn--md btn--danger`; "Cancelar" `btn--md btn--secondary`; sem ícones nos botões
- **Comportamento:** "Sim, desvincular" desvincula (ver `../README.md` › Páginas › Insumos
  sugeridos › Fluxo entre os componentes); "Cancelar", o X ou a tecla Esc fecham sem desvincular.
- **Regras:** abre quando um card emite `unlink`; o foco inicial fica em "Cancelar".

#### Confirmação de descarte do novo insumo sugerido
- **Regras:** a mesma confirmação da criação de Tipo OS (ver `../create/app-so-type-new.md` ›
  Comportamentos), com o texto `iclass.generic.label.discard-new-confirm` e uma diferença: o botão que
  aceita descartar é "Sim, sair" (`iclass.generic.label.yes-exit`), no lugar de "Sim, cancelar". Abre
  quando o painel "Novo Insumo Sugerido" emite `cancel` dizendo que algo foi preenchido.

### Layout
A aba é uma coluna (`.suggested-supplies`), com as duas seções uma abaixo da outra:

1. **Seção Insumos sugeridos**, na moldura de `app-supply-section`. No cabeçalho, as ações, nesta
   ordem: "Adicionar", "Filtros" e "Atualizar". No corpo, de cima para baixo: o painel aberto
   (Novo, Vincular ou Copiar), o painel de filtro, os chips, a lista de cards (ou a mensagem) e o
   paginador.
2. **Seção Conjunto de Insumos sugeridos** (`app-so-type-suggested-supply-sets`).

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 2 skeletons de `3.5rem` de altura (cantos de 6px) no lugar dos cards; sem paginador |
| Com insumos | Há insumos sugeridos vinculados que atendem ao filtro | Cards e, com mais de 3, o paginador |
| Sem insumos | Nenhum insumo sugerido vinculado | Ícone `pi pi-folder-open` e `iclass.generic.label.no-suggested-supplies` |
| Sem resultado | Há vinculados, nenhum atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Painel aberto | Depois de escolher um item do "Adicionar" | O painel no topo do corpo; "Adicionar" desabilitado; a lista continua abaixo |
| Erro | A carga dos insumos sugeridos falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
| Classe                                                           | Definição                                                                                                                                                                                                                                              |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| .suggested-supplies                                              | display: flex;<br>flex-direction: column;<br>gap: 1rem;                                                                                                                                                                                                |
| :host ::ng-deep .suggested-supplies-menu .p-overlaypanel-content | padding: 0.25rem 0;                                                                                                                                                                                                                                    |
| .suggested-supplies-menu__list                                   | list-style: none;<br>margin: 0;<br>padding: 0;                                                                                                                                                                                                         |
| .suggested-supplies-menu__item                                   | display: flex;<br>align-items: center;<br>gap: 0.75rem;<br>width: 100%;<br>padding: 0.5rem 1rem;<br>border: none;<br>background: none;<br>font: inherit;<br>font-size: 0.875rem;<br>color: var(--text-color);<br>text-align: left;<br>cursor: pointer; |
| .suggested-supplies-menu__item:hover                             | background: var(--surface-hover);                                                                                                                                                                                                                      |
