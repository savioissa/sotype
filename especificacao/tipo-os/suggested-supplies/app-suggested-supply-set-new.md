# app-suggested-supply-set-new

### Aplicação
Painel "Novo Conjunto de Insumo Sugerido", que abre dentro da seção Conjunto de Insumos sugeridos
de `app-so-type-suggested-supply-sets`, acima da lista, ao escolher "Novo Conjunto de Insumo
sugerido" no menu "Adicionar". Tem Código, Status e a lista de todos os insumos sugeridos, para
marcar os que entram no conjunto. O painel não grava nada: entrega os valores ao pai, que cria o
conjunto e o vincula ao Tipo OS.

### Componentização
| Componente                    | Tipo    | Onde é usado |
| ----------------------------- | ------- | ------------ |
| `app-suggested-supply-filter` | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-suggested-supply-filter.md`) |
| `app-suggested-supply-card`   | Interno | Um por insumo sugerido da página atual, no modo selecionável (`app-suggested-supply-card.md`) |
| `p-dropdown`                  | Externo | Status |
| `p-button`                    | Externo | Botões "Cancelar", "Salvar", "Filtros" e "Atualizar" |
| `p-skeleton`                  | Externo | Cards enquanto a lista carrega |
| `p-paginator`                 | Externo | Paginação dos insumos sugeridos |

### Entradas e saídas
| Nome                | Tipo    | Descrição |
| ------------------- | ------- | --------- |
| `suggestedSupplies` | Entrada | Todos os insumos sugeridos cadastrados, que podem entrar no conjunto. Obrigatória. |
| `save`              | Saída   | Emitida ao clicar em "Salvar", com código, status e os insumos sugeridos marcados. |
| `cancel`            | Saída   | Emitida ao clicar em "Cancelar", dizendo se algo foi preenchido (o pai decide se pede confirmação). |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.new-supply-set-title`
- **CSS:** `t-title-sm m-0` (PrimeFlex); h3

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Comportamento:** ao clicar, emite `cancel` dizendo se algo foi preenchido.
- **Regras:** conta como preenchido: Código com algum caractere que não seja espaço, Status
  diferente de Ativo ou algum insumo sugerido marcado.

#### Botão "Salvar"
- **Tag:** `portal.generic.button.save`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `save`. O envio, o carregamento e os toasts são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:**
  - Habilitado só quando, ao mesmo tempo: Código tem algum caractere que não seja espaço e há pelo
    menos um insumo sugerido marcado. Sem tooltip quando desabilitado.
  - O que é salvo: Código sem espaços nas pontas, o Status e os insumos sugeridos marcados, com
    as quantidades que eles já têm, inclusive os que saíram da lista por causa do filtro.

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **Componente:** `pInputText`, sem preenchimento automático do navegador
- **CSS:** rótulo `t-label-field required`; campo `filter-panel__input w-full` (produto e PrimeFlex); campo compacto do produto, com 32px de altura
- **Regras:** obrigatório; até 60 caracteres (o campo não aceita mais).

#### Status
- **Tag:** `portal.generic.label.status` (rótulo); opções com as tags do status (ver `app-suggested-supply-set-card.md` › Status)
- **Componente:** `p-dropdown`, largura total, lista anexada ao `body`
- **CSS:** rótulo `t-label-field required`; elemento do campo `filter-panel__operator` e campo `w-full` (produto e PrimeFlex); seletor compacto do produto, com 32px de altura
- **Regras:** obrigatório; opções Ativo e Inativo, nessa ordem; começa em Ativo e não pode ficar vazio.

#### Rótulo "Insumos sugeridos" e contador
- **Tag:** `iclass.generic.label.suggested-supplies` (rótulo); contador `iclass.generic.label.selected-count`, com a quantidade de marcados em `{0}`
- **CSS:** `t-label-field`, com o texto do rótulo em `required`; contador `card-label`, cinza e sem negrito
- **Regras:** pelo menos um insumo sugerido é obrigatório. O contador conta todos os marcados,
  inclusive os fora da página ou do filtro.

#### Botões "Filtros" e "Atualizar"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter` e `pi pi-refresh`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** "Filtros" abre ou fecha o painel de filtro; "Atualizar" aplica o filtro em
  edição, volta para a página 1 e recarrega a lista, sem mudar o que está marcado.
- **Regras:** com o painel aberto, o elemento que envolve "Filtros" recebe `filter-toggle-active`,
  e o botão indica que está expandido (`aria-expanded`). "Atualizar" fica desabilitado enquanto a
  lista carrega.

#### Lista de insumos sugeridos
- **Componente:** `app-suggested-supply-card`, no modo selecionável
- **Comportamento:** ao marcar ou desmarcar a caixa de um card, o insumo sugerido entra ou sai do
  conjunto, e o contador atualiza.
- **Regras:** todos os insumos sugeridos cadastrados (vinculados ou não ao Tipo OS) que atendem ao
  filtro aplicado, na ordem em que vêm. Nenhum começa marcado.
- **Origem do dado:** insumos sugeridos

#### Mensagens de lista vazia e de sem resultado
- **Tag:** `iclass.generic.label.no-suggested-supplies` (nenhum insumo sugerido cadastrado, ícone
  `pi pi-folder-open`); `portal.generic.results-not-found` (nenhum atende ao filtro, ícone `pi pi-search`)
- **CSS:** `req-empty`

#### Paginador
- **Componente:** `p-paginator`, com até 5 números de página
- **CSS:** contêiner `reduce-paginator-size`; paginador `bg-transparent` (PrimeFlex); alinhado à direita, com botões de 2rem
- **Comportamento:** ao trocar de página, mostra os cards daquela página; o que está marcado não muda.
- **Regras:** 3 por página; só aparece com mais de 3; volta para a página 1 no "Atualizar".

### Layout
O painel (`insumo-layer`) é uma coluna:

1. **Cabeçalho** (`flex align-items-center justify-content-between gap-3` (PrimeFlex)): título à
   esquerda; "Cancelar" e "Salvar" à direita.
2. **Campos** em duas colunas (`grid`, cada um em `col-6 flex flex-column gap-1` (PrimeFlex)): Código e Status.
3. **Insumos sugeridos**, na largura toda (`col-12` (PrimeFlex)):
   - linha com o rótulo e o contador à esquerda e "Filtros" e "Atualizar" à direita;
   - painel de filtro (quando aberto) e chips;
   - lista de cards, um abaixo do outro (`flex flex-column gap-2` (PrimeFlex));
   - paginador.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Padrão | Painel aberto | Código vazio, Status Ativo, nenhum insumo marcado, "Salvar" desabilitado |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.5rem` de altura (cantos de 10px) no lugar dos cards; "Atualizar" desabilitado |
| Sem insumos cadastrados | Não há insumos sugeridos | Ícone `pi pi-folder-open` e `iclass.generic.label.no-suggested-supplies` |
| Sem resultado | Nenhum insumo sugerido atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Pronto para salvar | Código preenchido e pelo menos um insumo marcado | "Salvar" habilitado |
| Salvando | Depois do "Salvar", até a resposta | Carregamento no "Salvar"; "Cancelar" e "Salvar" desabilitados |

### CSS
| Classe | Definição |
| ------ | --------- |
| :host  | display: block; |
