# Tipo OS

Especificação das páginas do Tipo OS: lista, criação e home, com a aba Insumos sugeridos. Fonte:
a casca do protótipo `sotypes` (`src/app/telas/so-type/`). As regras confirmadas pelo time também
estão em `produto/regras/projeto.md`; onde as duas divergem, vale a casca.

### Entidade principal e secundárias

| Entidade | Papel | Tag | Tradução EN |
| -------- | ----- | --- | ----------- |
| Tipo OS | Principal | `iclass.generic.label.so-type` | SO Type |
| Tipo OS Tipo | Secundária | `iclass.generic.label.so-type-type` | SO Type Type |
| Tipo OS Descrição | Secundária | `iclass.generic.label.so-type-description` | SO Type Description |
| Tipo OS Tecnologia | Secundária | `iclass.generic.label.so-type-technology` | SO Type Technology |
| Tipo OS Detalhe | Secundária | `iclass.generic.label.so-type-detail` | SO Type Detail |
| Classe de OS | Secundária | `portal.generic.label.service-class` | SO Class |
| Insumo sugerido | Secundária | `iclass.generic.label.suggested-supply` | Suggested Supply |
| Conjunto de insumos sugeridos | Secundária | `iclass.generic.label.suggested-supply-sets` | Suggested supply sets |
| Material | Secundária | `iclass.generic.label.material` | Material |
| Equipamento | Secundária | `portal.generic.label.model` | Model |
| Tipo de equipamento | Secundária | `portal.generic.label.model-type` | Model Type |

### Glossário

| Termo | Significado |
| ----- | ----------- |
| Tipo OS | Classificação de uma ordem de serviço, identificada por código e resumo e formada pela combinação de Tipo OS Tipo, Descrição, Tecnologia e Detalhe, mais a Classe de OS. |
| Tipo OS Tipo, Tipo OS Descrição, Tipo OS Tecnologia, Tipo OS Detalhe | Cadastros auxiliares escolhidos no Tipo OS. Os quatro juntos formam a combinação única. No card lateral da home, aparecem com os nomes curtos Tipo, Descrição, Tecnologia e Detalhe. |
| Combinação única | Regra: dois Tipos OS não podem ter a mesma combinação de Tipo OS Tipo, Descrição, Tecnologia e Detalhe. |
| Classe de OS | Cadastro auxiliar escolhido no Tipo OS. Cada classe tem um Tipo de Classe OS. |
| Tipo de Classe OS | Instalação, Corretiva ou Preventiva. Vem da Classe de OS e não é escolhido no Tipo OS. |
| Requer | O que o Tipo OS exige no endereço: instalação, desinstalação ou ativo instalado. É definido fora do cadastro do Tipo OS e aparece só em leitura. |
| Insumo | O que se usa na ordem de serviço: um material, um equipamento ou um tipo de equipamento. Na casca, é a "opção" da escolha do insumo. |
| Insumo sugerido | Insumo recomendado, com Qtd. Inferior, Superior e Sugerida. Existe por conta própria e pode ser vinculado a vários Tipos OS. |
| Conjunto de insumos sugeridos | Grupo de insumos sugeridos já cadastrados, com código e status (Ativo ou Inativo). Existe por conta própria e pode ser vinculado a vários Tipos OS. O status só informa: conjunto inativo pode ser vinculado e copiado. |
| Vincular / Desvincular | Ligar um insumo sugerido ou um conjunto já cadastrado a um Tipo OS, ou tirar essa ligação. Desvincular não apaga o registro. |
| Copiar de outro Tipo OS | Vincular ao Tipo OS atual insumos sugeridos ou conjuntos que estão vinculados a outro Tipo OS. Não cria cópias: vincula os mesmos registros. |
| Escolha do insumo | A parte do "Novo Insumo Sugerido" com as abas Material, Equipamento e Tipo de Equipamento (`app-supply-picker`). |
| Somente leitura | Modo do formulário na home fora da edição: campos desabilitados e sem o aviso de unicidade. |
| Filtro em edição / filtro aplicado | O filtro que o usuário está preenchendo (painel e chips) e o que está valendo na lista. O em edição só passa a valer no "Atualizar". |
| Lista, Criação, Home, Insumos sugeridos | As páginas desta especificação. Insumos sugeridos é a segunda aba da home, especificada como página própria. |

### Pastas

Na raiz ficam este README e o `traducoes.md`. Há quatro pastas de página: `list/` (Lista),
`create/` (Criação), `home/` (Home, com a aba Cadastro) e `suggested-supplies/` (a aba Insumos
sugeridos da home). A pasta compartilhada `form/`, com README próprio, tem o formulário usado
pela criação e pela home.

| Pasta | Componente | Papel | Status |
| ----- | ---------- | ----- | ------ |
| list | `app-so-type-list` | list | definido |
| list | `app-so-type-filter` | filter | definido |
| list | `app-so-type-card` | card | definido |
| create | `app-so-type-new` | create | definido |
| home | `app-so-type-home` | home | definido |
| home | `app-so-type-summary-card` | sidebar | definido |
| form | `app-so-type-form` | form | definido |
| form | `app-so-type-uniqueness-notice` | uniqueness-notice | definido |
| suggested-supplies | `app-so-type-suggested-supplies` | suggested-supplies | definido |
| suggested-supplies | `app-so-type-suggested-supply-sets` | suggested-supply-sets | definido |
| suggested-supplies | `app-supply-section` | section | definido |
| suggested-supplies | `app-suggested-supply-card` | card | definido |
| suggested-supplies | `app-suggested-supply-filter` | filter | definido |
| suggested-supplies | `app-suggested-supply-new` | new | definido |
| suggested-supplies | `app-supply-picker` | picker | definido |
| suggested-supplies | `app-supply-option-card` | option-card | definido |
| suggested-supplies | `app-supply-option-filter` | option-filter | definido |
| suggested-supplies | `app-suggested-supply-link-panel` | link-panel | definido |
| suggested-supplies | `app-suggested-supply-copy-panel` | copy-panel | definido |
| suggested-supplies | `app-so-type-source-filter` | source-filter | definido |
| suggested-supplies | `app-suggested-supply-set-card` | card | definido |
| suggested-supplies | `app-suggested-supply-table` | table | definido |
| suggested-supplies | `app-suggested-supply-set-new` | new | definido |
| suggested-supplies | `app-suggested-supply-set-link-panel` | link-panel | definido |
| suggested-supplies | `app-suggested-supply-set-copy-panel` | copy-panel | definido |
| suggested-supplies | `app-supply-set-filter` | filter | definido |

A pasta `form/` é usada pela Criação e pela Home.

## Páginas

### Lista

#### Propósito
Encontrar e consultar os Tipos OS cadastrados. Daqui o usuário abre a home de um Tipo OS ou
começa a criação de um novo. Rota `/so-types`, que também é o destino da raiz da aplicação.

#### Componentização
| Componente | Tipo | Papel na página |
| ---------- | ---- | --------------- |
| `app-so-type-list` | Interno | Contêiner: cabeçalho, painéis, resultado e paginador (`list/app-so-type-list.md`) |
| `app-so-type-filter` | Interno | Painel de filtro e linha "Filtros selecionados" (`list/app-so-type-filter.md`) |
| `app-so-type-card` | Interno | Um Tipo OS da página atual (`list/app-so-type-card.md`) |
| `app-icl-generic-ordering` | Externo | Painel "Ordenar por" e linha "Ordenadores aplicados" |
| `app-icl-generic-navigation-handler` | Externo | Botão "Abrir" de cada card |
| `p-button`, `p-skeleton`, `p-paginator`, `p-dropdown`, `p-multiSelect`, `p-chip` | Externo | Botões, carregamento, paginação e campos de filtro |
| `p-toast` | Externo | Toast de erro ao carregar; fica na raiz da aplicação, no canto superior direito |

#### Layout
1. **Cabeçalho**, de `app-so-type-list`: título e botões "Novo", "Filtros", "Ordenação" e "Atualizar".
2. **Conteúdo**, nesta ordem: painel de filtro (`app-so-type-filter`, parte Painel), painel de
   ordenação (`app-icl-generic-ordering`, parte Painel), "Filtros selecionados"
   (`app-so-type-filter`, parte Chips), "Ordenadores aplicados" (`app-icl-generic-ordering`, parte
   Chips), cards (`app-so-type-card`) e paginador.

#### Fluxo entre os componentes
- **Repasse de dados.** `app-so-type-list` entrega o filtro em edição às duas instâncias de
  `app-so-type-filter` (Painel e Chips) e a ordenação em edição, com os campos ordenáveis, às duas
  instâncias de `app-icl-generic-ordering`. Entrega a cada `app-so-type-card` um Tipo OS da página
  atual, que repassa o destino `/so-types/:id` ao `app-icl-generic-navigation-handler`.
- **Filtro.** Dado o painel de filtro aberto, quando o usuário altera um campo, então
  `app-so-type-filter` emite o filtro inteiro (saída `filtroChange`), e `app-so-type-list` o guarda
  como filtro em edição: as duas instâncias passam a mostrar o mesmo valor (o painel e os chips
  ficam iguais), mas a lista não muda. O mesmo vale para remover um chip e para "Limpar filtros".
- **Ordenação.** Dado o painel de ordenação aberto, quando o usuário escolhe campo ou direção, ou
  remove o chip, então `app-icl-generic-ordering` emite a ordenação inteira (saída
  `ordenacaoChange`), e `app-so-type-list` a guarda como ordenação em edição, sem mudar a lista.
- **Atualizar.** Quando o usuário clica em "Atualizar", então `app-so-type-list` aplica o filtro e
  a ordenação em edição, volta para a página 1 e recarrega; os cards passam a mostrar o novo resultado.
- **Navegação.** "Novo" leva à Criação (`/so-types/new`; ver Páginas › Criação). "Abrir" de um
  card leva à Home do Tipo OS (`/so-types/:id`; ver Páginas › Home).
- **Toasts.** Na falha da carga, toast de erro `iclass.generic.label.error-load-list`.

### Criação

#### Propósito
Criar um Tipo OS. Página própria (`/so-types/new`), aberta a partir da lista. Ao cancelar, o
usuário volta para a lista; ao salvar, vai para a home do Tipo OS criado.

#### Componentização
| Componente | Tipo | Papel na página |
| ---------- | ---- | --------------- |
| `app-so-type-new` | Interno | Contêiner: cabeçalho, salvamento e confirmação de descarte (`create/app-so-type-new.md`) |
| `app-so-type-form` | Interno | Corpo do formulário, em edição (`form/app-so-type-form.md`) |
| `app-so-type-uniqueness-notice` | Interno | Aviso de unicidade, dentro do formulário (`form/app-so-type-uniqueness-notice.md`) |
| `p-button`, `p-dropdown`, `p-confirmDialog` | Externo | Botões, listas e confirmação de descarte |
| `p-toast` | Externo | Toasts de sucesso e de erro; fica na raiz da aplicação, no canto superior direito |

#### Layout
1. **Cabeçalho**, de `app-so-type-new`: título, "Cancelar" e "Salvar".
2. **Conteúdo:** `app-so-type-form`, com o aviso de unicidade entre Código/Resumo e os campos da combinação.

#### Fluxo entre os componentes
- **Repasse de dados.** `app-so-type-new` entrega a `app-so-type-form` os valores do formulário
  (vazios no início), sem `currentId`. O formulário busca as opções das listas e decide o estado
  de `app-so-type-uniqueness-notice`.
- **Edição.** Quando o usuário altera um campo, então `app-so-type-form` emite todos os valores
  (saída `valueChange`), e `app-so-type-new` os guarda e reavalia a habilitação do "Salvar"
  (campos obrigatórios e combinação disponível).
- **Salvar.** Dado o "Salvar" habilitado, quando o usuário clica, então a página envia o Tipo OS;
  no sucesso, toast `iclass.generic.label.so-type-created` e navegação para a Home do criado
  (`/so-types/:id`, substituindo a criação no histórico); na falha, toast `internal.error`.
- **Cancelar e sair.** Dado algo preenchido, quando o usuário clica em "Cancelar" ou sai da página,
  então abre a confirmação de descarte (ver `create/app-so-type-new.md` › Comportamentos); sem nada
  preenchido, volta para a lista (`/so-types`) direto.

### Home

#### Propósito
Consultar e editar os dados de um Tipo OS (`/so-types/:id`). O usuário chega pela lista ou logo
depois de criar o Tipo OS. A home tem só duas abas: Cadastro, descrita aqui, e Insumos sugeridos,
descrita em Páginas › Insumos sugeridos.

#### Componentização
| Componente | Tipo | Papel na página |
| ---------- | ---- | --------------- |
| `app-so-type-home` | Interno | Contêiner: breadcrumb, abas, edição e não encontrado (`home/app-so-type-home.md`) |
| `app-so-type-summary-card` | Interno | Card lateral de resumo (`home/app-so-type-summary-card.md`) |
| `app-so-type-form` | Interno | Aba Cadastro, em somente leitura ou em edição (`form/app-so-type-form.md`) |
| `app-so-type-uniqueness-notice` | Interno | Aviso de unicidade, só em edição (`form/app-so-type-uniqueness-notice.md`) |
| `app-so-type-suggested-supplies` | Interno | Aba Insumos sugeridos (ver Páginas › Insumos sugeridos) |
| `p-tabView`, `p-button`, `p-dropdown`, `p-confirmDialog` | Externo | Abas, botões, listas e confirmação de descarte |
| `p-toast` | Externo | Toasts de sucesso e de erro; fica na raiz da aplicação, no canto superior direito |

#### Layout
1. **Breadcrumb**, no topo.
2. **Corpo**, em duas colunas: à esquerda, `app-so-type-summary-card` (18rem); à direita, as abas.
   Na aba Cadastro, a linha de botões ("Editar", ou "Cancelar" e "Salvar") e, abaixo,
   `app-so-type-form`, com o mesmo layout do corpo da criação (ver Páginas › Criação › Layout).

#### Fluxo entre os componentes
- **Repasse de dados.** `app-so-type-home` busca o Tipo OS pela rota e entrega a
  `app-so-type-summary-card` o Tipo OS com os nomes das referências, e a `app-so-type-form` os
  valores salvos (fora da edição, com `readonly`) ou o rascunho da edição, com o `currentId`.
  Entrega o identificador a `app-so-type-suggested-supplies`.
- **Editar.** Quando o usuário clica em "Editar", então a home copia os valores salvos para o
  rascunho e entrega o formulário em edição.
- **Edição.** Os fluxos são os mesmos da criação (`valueChange` e reavaliação do "Salvar"),
  trocando "Criar" por "Salvar" e sem contar o próprio Tipo OS na combinação única.
- **Salvar.** No sucesso, toast `iclass.generic.label.so-type-updated`, a home volta à leitura e o card
  lateral recebe o Tipo OS atualizado; na falha, toast `internal.error` e a edição continua.
- **Cancelar e sair.** Com alterações, "Cancelar", o breadcrumb, o menu e o voltar do navegador
  abrem a confirmação de descarte (ver `home/app-so-type-home.md` › Comportamentos).
- **Abas.** Quando o usuário troca de aba, então a URL ganha ou perde `?tab=suggested-supplies`. O
  card lateral continua visível nas duas abas.
- **Navegação.** "Página inicial" do breadcrumb e "Voltar para a lista" (no estado Não encontrado)
  levam à Lista (`/so-types`).

### Insumos sugeridos

#### Propósito
Ver e gerenciar os insumos sugeridos e os conjuntos de insumos sugeridos vinculados a um Tipo OS.
É a segunda aba da home (`/so-types/:id?tab=suggested-supplies`). Em cada seção, o usuário cria
um registro novo, vincula registros que já existem, copia os de outro Tipo OS ou desvincula.

#### Componentização
| Componente | Tipo | Papel na página |
| ---------- | ---- | --------------- |
| `app-so-type-suggested-supplies` | Interno | Contêiner da aba e seção Insumos sugeridos (`suggested-supplies/app-so-type-suggested-supplies.md`) |
| `app-so-type-suggested-supply-sets` | Interno | Seção Conjunto de Insumos sugeridos (`suggested-supplies/app-so-type-suggested-supply-sets.md`) |
| `app-supply-section` | Interno | Moldura recolhível das duas seções (`suggested-supplies/app-supply-section.md`) |
| `app-suggested-supply-card` | Interno | Insumo sugerido, vinculado ou selecionável (`suggested-supplies/app-suggested-supply-card.md`) |
| `app-suggested-supply-filter` | Interno | Filtro de insumos sugeridos (`suggested-supplies/app-suggested-supply-filter.md`) |
| `app-suggested-supply-new` | Interno | Painel "Novo Insumo Sugerido" (`suggested-supplies/app-suggested-supply-new.md`) |
| `app-supply-picker` | Interno | Escolha do insumo (`suggested-supplies/app-supply-picker.md`) |
| `app-supply-option-card` | Interno | Insumo na escolha e insumo escolhido (`suggested-supplies/app-supply-option-card.md`) |
| `app-supply-option-filter` | Interno | Filtro da escolha do insumo (`suggested-supplies/app-supply-option-filter.md`) |
| `app-suggested-supply-link-panel` | Interno | Painel de vincular insumo sugerido (`suggested-supplies/app-suggested-supply-link-panel.md`) |
| `app-suggested-supply-copy-panel` | Interno | Painel de copiar insumos sugeridos de outro Tipo OS (`suggested-supplies/app-suggested-supply-copy-panel.md`) |
| `app-so-type-source-filter` | Interno | Filtro dos Tipos OS de origem nos dois painéis de copiar (`suggested-supplies/app-so-type-source-filter.md`) |
| `app-suggested-supply-set-card` | Interno | Conjunto, vinculado ou selecionável (`suggested-supplies/app-suggested-supply-set-card.md`) |
| `app-suggested-supply-table` | Interno | Insumos sugeridos de um conjunto expandido (`suggested-supplies/app-suggested-supply-table.md`) |
| `app-suggested-supply-set-new` | Interno | Painel "Novo Conjunto" (`suggested-supplies/app-suggested-supply-set-new.md`) |
| `app-suggested-supply-set-link-panel` | Interno | Painel de vincular conjunto (`suggested-supplies/app-suggested-supply-set-link-panel.md`) |
| `app-suggested-supply-set-copy-panel` | Interno | Painel de copiar conjuntos de outro Tipo OS (`suggested-supplies/app-suggested-supply-set-copy-panel.md`) |
| `app-supply-set-filter` | Interno | Filtro de conjuntos (`suggested-supplies/app-supply-set-filter.md`) |
| `p-button`, `p-overlayPanel`, `p-skeleton`, `p-paginator`, `p-checkbox`, `p-tag`, `p-dropdown`, `p-multiSelect`, `p-chip`, `p-inputNumber`, `p-selectButton` | Externo | Botões, menus, carregamento, paginação, seleção, etiquetas e campos |
| `p-confirmDialog` | Externo | Confirmações de desvincular e de descartar, centralizadas sobre a página |
| `p-toast` | Externo | Toasts de sucesso e de erro; fica na raiz da aplicação, no canto superior direito |

#### Layout
Dentro da aba, à direita do card lateral da home:

1. **Seção Insumos sugeridos** (`app-so-type-suggested-supplies` na moldura de `app-supply-section`):
   cabeçalho com título, quantidade, "Adicionar", "Filtros" e "Atualizar"; corpo com o painel
   aberto, o filtro, os cards de `app-suggested-supply-card` e o paginador.
2. **Seção Conjunto de Insumos sugeridos** (`app-so-type-suggested-supply-sets`), com a mesma
   estrutura e os cards de `app-suggested-supply-set-card`.

As duas seções são independentes: filtro, página, painel aberto e quantidade de cada uma não
afetam a outra.

#### Fluxo entre os componentes
- **Repasse de dados.** `app-so-type-home` entrega o identificador do Tipo OS a
  `app-so-type-suggested-supplies`, que o repassa a `app-so-type-suggested-supply-sets`. Cada seção
  busca os seus vinculados e entrega a `app-supply-section` o título, a quantidade, as ações e o corpo.
  - Seção Insumos sugeridos: entrega a cada `app-suggested-supply-card` um insumo sugerido; ao
    `app-suggested-supply-link-panel`, os insumos sugeridos ainda não vinculados; ao
    `app-suggested-supply-copy-panel`, os outros Tipos OS, cada um com os insumos sugeridos dele, e
    os já vinculados ao Tipo OS atual.
  - Seção de conjuntos: entrega a cada `app-suggested-supply-set-card` um conjunto, que entrega os
    insumos sugeridos dele a `app-suggested-supply-table`; ao `app-suggested-supply-set-new`,
    todos os insumos sugeridos cadastrados; ao `app-suggested-supply-set-link-panel`, os conjuntos
    ainda não vinculados; ao `app-suggested-supply-set-copy-panel`, os outros Tipos OS que têm
    conjuntos vinculados, com os conjuntos deles, e os já vinculados.
  - `app-suggested-supply-new` entrega a `app-supply-picker` nada; o picker busca os insumos de
    cada aba e entrega a `app-supply-option-filter` os campos da aba e o filtro em edição dela.
- **Filtros.** Em cada lugar com filtro (seções, painéis de vincular, painéis de copiar, novo
  conjunto e escolha do insumo), o componente de filtro emite o filtro inteiro (saída
  `filtroChange`), e o dono da lista o guarda como filtro em edição, sem mudar a lista. O
  "Atualizar" do mesmo lugar aplica o filtro e volta para a página 1.
- **Abrir um painel.** Quando o usuário escolhe um item do menu "Adicionar" de uma seção, então a
  seção abre o painel no topo do corpo e desabilita o "Adicionar" até o painel fechar.
- **Novo insumo sugerido.** Quando o usuário clica em "Selecionar" num `app-supply-option-card`,
  então o card emite o insumo (saída `select`), o `app-supply-picker` o repassa (saída `select`) e
  `app-suggested-supply-new` troca o picker pelo card do insumo escolhido e reavalia o "Salvar".
  Quando o painel emite `save`, então `app-so-type-suggested-supplies` cria o insumo sugerido e o
  vincula ao Tipo OS: durante o envio, o "Salvar" do painel mostra carregamento e os botões do
  painel ficam desabilitados; no sucesso, toast `iclass.generic.label.suggested-supply-created`
  (sem texto, por 4 segundos), o painel fecha e o insumo sugerido entra na lista; na falha, toast
  `internal.error` e o painel continua aberto, preenchido.
- **Novo conjunto.** Quando `app-suggested-supply-set-new` emite `save`, então
  `app-so-type-suggested-supply-sets` cria o conjunto e o vincula, com o mesmo carregamento; no
  sucesso, toast `iclass.generic.label.supply-set-created` e o painel fecha; na falha, toast
  `internal.error` e o painel continua preenchido.
- **Cancelar um painel Novo.** Quando o painel emite `cancel` dizendo que algo foi preenchido,
  então a seção abre a confirmação de descarte (ver `create/app-so-type-new.md` ›
  Comportamentos, texto `iclass.generic.label.discard-new-confirm`). Aceitar fecha o painel: no Novo
  Insumo Sugerido o botão é "Sim, sair" (`iclass.generic.label.yes-exit`); no Novo Conjunto, "Sim,
  cancelar". Sem nada preenchido, fecha direto.
- **Vincular e copiar.** Quando um painel de vincular emite `link`, ou um de copiar emite `copy`,
  então a seção vincula os registros marcados ao Tipo OS, sem repetir os já vinculados. Durante o
  envio, o botão "Vincular (n)" ou "Copiar (n)" mostra carregamento e os botões do painel ficam
  desabilitados. No sucesso, toast `iclass.generic.label.suggested-supplies-linked` (seção Insumos
  sugeridos) ou `iclass.generic.label.supply-sets-linked` (seção de conjuntos), sem texto, por 4
  segundos, o painel fecha e a lista e a quantidade da seção são atualizadas; na falha, toast
  `internal.error` e o painel continua aberto, com a seleção. O "Cancelar" desses painéis fecha
  sem confirmação.
- **Seleção nos painéis.** Quando o usuário marca a caixa de um card selecionável, então o card
  emite o novo valor (saída `selectedChange`), e o painel atualiza a seleção e o número no botão
  "Vincular (n)" ou no contador do novo conjunto.
- **Desvincular.** Quando um card vinculado emite `unlink`, então a seção abre a confirmação de
  desvincular dela (ver `suggested-supplies/app-so-type-suggested-supplies.md` › Confirmação de
  desvincular, ou a de `app-so-type-suggested-supply-sets.md`). Ao confirmar, o "Sim,
  desvincular" mostra carregamento e os dois botões ficam desabilitados; no sucesso, o registro sai
  da lista (continua existindo e vinculado a outros Tipos OS), a quantidade diminui e aparece o
  toast `iclass.generic.label.suggested-supply-unlinked` (insumo sugerido) ou
  `iclass.generic.label.supply-set-unlinked` (conjunto), sem texto, por 4 segundos; na falha,
  toast `internal.error` e o registro continua na lista.
- **Navegação.** Os botões "Abrir" de insumo sugerido, conjunto e insumo, e o ícone ao lado do
  código nas tabelas, abrem o registro numa nova aba do navegador.
- **Toasts de carga.** Na falha da carga de qualquer lista da aba, toast de erro
  `iclass.generic.label.error-load-list`, e a lista fica como estava.

### Referências visuais

— (não se aplica: o time optou por não anexar prints a esta especificação)
