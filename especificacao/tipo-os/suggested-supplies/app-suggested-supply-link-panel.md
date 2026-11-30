# app-suggested-supply-link-panel

### Aplicação
Painel "Vincular insumo sugerido", que abre dentro da seção Insumos sugeridos de
`app-so-type-suggested-supplies`, acima da lista, ao escolher "Vincular insumo sugerido" no menu
"Adicionar". Lista os insumos sugeridos já cadastrados que ainda não estão vinculados ao Tipo OS,
com seleção múltipla, filtro e paginação. O painel não grava nada: entrega os marcados ao pai,
que os vincula.

### Componentização
| Componente                    | Tipo    | Onde é usado |
| ----------------------------- | ------- | ------------ |
| `app-suggested-supply-filter` | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-suggested-supply-filter.md`) |
| `app-suggested-supply-card`   | Interno | Um por insumo sugerido da página atual, no modo selecionável (`app-suggested-supply-card.md`) |
| `p-button`                    | Externo | Botões "Filtros", "Atualizar", "Cancelar" e "Vincular (n)" |
| `p-skeleton`                  | Externo | Cards enquanto a lista carrega |
| `p-paginator`                 | Externo | Paginação |

### Entradas e saídas
| Nome         | Tipo    | Descrição |
| ------------ | ------- | --------- |
| `candidates` | Entrada | Os insumos sugeridos que ainda não estão vinculados ao Tipo OS. Obrigatória. Ao mudar, a lista volta para a página 1. |
| `link`       | Saída   | Emitida ao clicar em "Vincular (n)", com os insumos sugeridos marcados. |
| `cancel`     | Saída   | Emitida ao clicar em "Cancelar". |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.select-suggested-supplies`
- **CSS:** `t-title-sm m-0` (PrimeFlex); h3

#### Botão "Filtros"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro.
- **Regras:** com o painel aberto, o elemento que envolve o botão recebe `filter-toggle-active`, e o botão indica que está expandido (`aria-expanded`).

#### Botão "Atualizar"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, aplica o filtro em edição, volta para a página 1 e recarrega a
  lista (estado Carregando). A seleção não muda.

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, emite `cancel`. Não pede confirmação, mesmo com itens marcados.

#### Botão "Vincular (n)"
- **Tag:** `iclass.generic.label.link-count`, com a quantidade de insumos sugeridos marcados no parâmetro `{0}`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `link` com os marcados. O envio, o carregamento e os toasts
  são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:**
  - Habilitado com pelo menos um insumo sugerido marcado. Sem tooltip quando desabilitado.
  - Os marcados que saíram da lista por causa do filtro continuam marcados e entram no vínculo.
  - O que é salvo: o vínculo dos insumos sugeridos marcados com o Tipo OS, sem criar insumos
    sugeridos novos.

#### Lista de insumos sugeridos
- **Componente:** `app-suggested-supply-card`, no modo selecionável, um por insumo sugerido da página atual
- **CSS:** `flex flex-column gap-2` (PrimeFlex)
- **Comportamento:** ao marcar ou desmarcar a caixa de um card, o insumo sugerido entra ou sai da
  seleção, e o "Vincular (n)" atualiza a quantidade.
- **Regras:** os candidatos que atendem ao filtro aplicado, na ordem em que vêm. Nenhum começa marcado.
- **Origem do dado:** insumos sugeridos não vinculados ao Tipo OS

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty`
- **Regras:** há candidatos, mas nenhum atende ao filtro aplicado.

#### Mensagem de nada a vincular
- **Tag:** `iclass.generic.label.no-suggested-supplies-to-link`
- **CSS:** `req-empty`; sem ícone
- **Regras:** todos os insumos sugeridos cadastrados já estão vinculados ao Tipo OS.

#### Paginador
- **Componente:** `p-paginator`
- **CSS:** contêiner `reduce-paginator-size mt-2` (PrimeFlex); paginador `bg-transparent` (PrimeFlex); alinhado à direita, com botões de 2rem
- **Comportamento:** ao trocar de página, mostra os cards daquela página; a seleção não muda.
- **Regras:** 3 por página; só aparece com mais de 3; volta para a página 1 no "Atualizar".

### Layout
Um quadro de fundo azul-claro e borda azul (`.selection-panel`), em coluna:

1. **Cabeçalho (`flex align-items-center justify-content-between gap-3 mb-3` (PrimeFlex)):** título à
   esquerda; "Cancelar" e "Vincular (n)" à direita (`flex gap-2` (PrimeFlex)).
2. **Linha de "Filtros" e "Atualizar"**, abaixo do cabeçalho, alinhados à direita
   (`flex justify-content-end gap-2 mb-2` (PrimeFlex)).
3. **Filtro:** painel (quando aberto) e chips (`flex flex-column gap-2 mb-2` (PrimeFlex)).
4. **Lista** de cards (`flex flex-column gap-2` (PrimeFlex)).
5. **Paginador**, à direita.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.5rem` de altura (cantos de 6px) no lugar dos cards; sem paginador |
| Com resultados | Há candidatos que atendem ao filtro | Cards selecionáveis e, com mais de 3, o paginador |
| Sem resultado | Há candidatos, nenhum atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Nada a vincular | Todos os insumos sugeridos já estão vinculados | `iclass.generic.label.no-suggested-supplies-to-link` |
| Com seleção | Pelo menos um marcado | "Vincular (n)" habilitado, com a quantidade |
| Erro | A carga dos candidatos falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
Este painel usa só `.selection-panel`. As demais classes do quadro de seleção são usadas pelos painéis `app-suggested-supply-copy-panel`,
`app-suggested-supply-set-link-panel` e `app-suggested-supply-set-copy-panel`:

| Classe                                  | Definição |
| --------------------------------------- | --------- |
| .selection-panel                        | padding: 0.75rem 1rem 1rem;<br>border: 1px solid #89B4FA;<br>border-radius: 10px;<br>background: #F5F9FF; |
| .selection-panel__header                | display: flex;<br>align-items: center;<br>justify-content: space-between;<br>gap: 1rem;<br>margin-bottom: 0.75rem; |
| .selection-panel__header h3             | margin: 0;<br>font-family: 'Geist', sans-serif;<br>font-size: 14px;<br>font-weight: 500;<br>color: #1F2937; |
| .selection-panel__actions               | display: flex;<br>gap: 0.5rem; |
| .selection-panel__items                 | display: flex;<br>flex-direction: column;<br>gap: 0.5rem; |
| .selection-panel__empty                 | margin: 0;<br>padding: 1.5rem;<br>text-align: center;<br>color: var(--text-color-secondary); |
| :host ::ng-deep .selection-panel__paginator | justify-content: flex-end;<br>margin-top: 0.5rem;<br>background: transparent; |
