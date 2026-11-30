# app-so-type-list

### Aplicação
Contêiner da página de lista de Tipos OS (rota `/so-types`, que também é o destino da raiz da
aplicação). Organiza o cabeçalho com as ações, os painéis de filtro e de ordenação, os cards e o
paginador. É dono do painel de ordenação e decide qual resultado é exibido: o filtro e a
ordenação em edição só passam a valer no "Atualizar".

### Componentização
| Componente                 | Tipo    | Onde é usado |
| -------------------------- | ------- | ------------ |
| `app-so-type-filter`       | Interno | Duas instâncias: o painel de filtro, quando o botão "Filtros" está ligado, e a linha "Filtros selecionados", quando há filtro preenchido (`app-so-type-filter.md`) |
| `app-so-type-card`         | Interno | Um por Tipo OS da página atual (`app-so-type-card.md`) |
| `app-icl-generic-ordering` | Externo | Duas instâncias: o painel "Ordenar por", quando o botão "Ordenação" está ligado, e a linha "Ordenadores aplicados", quando há ordenação definida |
| `p-button`                 | Externo | Botões "Novo", "Filtros", "Ordenação" e "Atualizar" |
| `p-skeleton`               | Externo | Cards e paginador enquanto a lista carrega |
| `p-paginator`              | Externo | Paginação do resultado |
| `p-toast`                  | Externo | Mensagem de erro ao carregar. O `p-toast` fica na raiz da aplicação, no canto superior direito, e pode cobrir os botões do cabeçalho enquanto estiver visível |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.so-types`
- **CSS:** `page-header__title`; h1

#### Botão "Novo"
- **Tag:** `portal.generic.label.new`
- **Componente:** `p-button`
- **Ícone:** `pi pi-plus`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, abre a criação de Tipo OS (`/so-types/new`; ver `../README.md` › Páginas › Criação).

#### Botão "Filtros"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro. Fechar o painel não limpa nem aplica o filtro.
- **Regras:** com o painel aberto, o elemento que envolve o botão recebe `filter-toggle-active`, e o botão indica que está expandido (`aria-expanded`).

#### Botão "Ordenação"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-sort-amount-down`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, abre ou fecha o painel de ordenação. Fechar o painel não limpa nem aplica a ordenação.
- **Regras:** com o painel aberto, o elemento que envolve o botão recebe `filter-toggle-active`, e o botão indica que está expandido (`aria-expanded`).

#### Botão "Atualizar"
- **Tag:** `portal.generic.button.refresh`
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--primary header-btn`
- **Comportamento:** ao clicar, aplica à lista o filtro e a ordenação em edição, volta para a página 1 e recarrega a lista (estado Carregando). Os painéis continuam como estavam, abertos ou fechados.
- **Regras:** desabilitado enquanto a lista carrega.

#### Painel de ordenação
- **Componente:** `app-icl-generic-ordering` (aparência e comportamento interno são os dele), com a entidade `iclass.generic.label.so-type`
- **Regras:**
  - Recebe os campos ordenáveis, nesta ordem (a ordem do card): Código (`portal.generic.label.code`),
    Resumo (`portal.generic.label.summary`), Tipo OS Tipo (`iclass.generic.label.so-type-type`), Tipo OS
    Descrição (`iclass.generic.label.so-type-description`), Tipo OS Tecnologia (`iclass.generic.label.so-type-technology`),
    Tipo OS Detalhe (`iclass.generic.label.so-type-detail`), Classe de OS (`portal.generic.label.service-class`),
    Tipo de Classe OS (`iclass.generic.label.so-class-type`) e Requer (`iclass.generic.label.so-type-requires`).
  - Um campo por vez; escolher outro campo substitui o anterior.
  - Ordenação inicial: Resumo, crescente. Ela já vem aplicada ao abrir a página e aparece como chip
    na linha "Ordenadores aplicados" (`iclass.generic.label.applied-sorters`, tag nova usada pelo
    componente).
  - A direção se escolhe no painel; o chip só remove a ordenação.
  - Mudar ou remover a ordenação não muda a lista até o "Atualizar". Sem ordenação aplicada, a
    lista fica na ordem em que vem.
  - A comparação ignora maiúsculas, minúsculas e acentos, e compara números dentro do texto pelo
    valor (ex.: "2" antes de "10"). Valores vazios (`--`) ficam por último na ordem crescente.

#### Lista de cards
- **Componente:** `app-so-type-card`, um por Tipo OS da página atual
- **CSS:** `list-stack`
- **Regras:** mostra o resultado do filtro e da ordenação aplicados no último "Atualizar".
- **Origem do dado:** lista de Tipos OS

#### Paginador
- **Componente:** `p-paginator`, com até 5 números de página e os botões de primeira e última página
- **CSS:** contêiner `reduce-paginator-size`; paginador `bg-transparent` (PrimeFlex)
- **Comportamento:** ao trocar de página, mostra os cards daquela página.
- **Regras:**
  - 5 Tipos OS por página, por decisão do time (o padrão de listas é 7).
  - Só aparece quando o resultado tem mais de 5 Tipos OS.
  - Volta para a página 1 no "Atualizar".

#### Mensagem de lista vazia
- **Tag:** `iclass.generic.label.no-so-types-registered`
- **Ícone:** `pi pi-folder-open`
- **CSS:** `req-empty`

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty`

### Layout
A página é uma coluna com altura mínima do espaço disponível e fundo cinza-claro, em duas seções:

1. **Cabeçalho (`page-header`):** título à esquerda; botões "Novo", "Filtros", "Ordenação" e
   "Atualizar" à direita, nessa ordem (`page-header__actions`).
2. **Conteúdo (`page-content`):** em ordem fixa, de cima para baixo: painel de filtro, painel de
   ordenação, "Filtros selecionados", "Ordenadores aplicados", lista de cards (ou a mensagem de
   vazio ou de sem resultado) e o paginador, alinhado à direita.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 5 skeletons do tamanho de um card (`4.75rem` de altura, cantos de 10px) no lugar dos cards, e um skeleton de `18rem` × `2rem` à direita no lugar do paginador; a lista fica com `aria-busy`. Botão "Atualizar" desabilitado |
| Com resultados | Há Tipos OS que atendem ao filtro aplicado | Cards da página atual e, com mais de 5, o paginador |
| Vazio (sem cadastro) | Não há nenhum Tipo OS cadastrado | Ícone `pi pi-folder-open` e `iclass.generic.label.no-so-types-registered`; sem paginador |
| Sem resultado (com filtro) | Há Tipos OS cadastrados, mas nenhum atende ao filtro aplicado | Ícone `pi pi-search` e `portal.generic.results-not-found`; sem paginador |
| Erro | A carga da lista falhou | Toast de erro com `iclass.generic.label.error-load-list`; a página fica como estava antes da carga (cards, filtro e ordenação) |

### CSS
| Classe | Definição |
| ------ | --------- |
| :host  | display: block;<br>min-height: 100%;<br>background: #FAFAFA; |
