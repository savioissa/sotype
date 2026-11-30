# app-supply-picker

### Aplicação
Escolha do insumo no "Novo Insumo Sugerido" (`app-suggested-supply-new`): abas Material,
Equipamento e Tipo de Equipamento, com filtro, lista paginada de insumos e o botão "Selecionar"
em cada um. Aparece enquanto nenhum insumo foi escolhido; ao escolher, some e dá lugar ao card do
insumo escolhido (ver `app-suggested-supply-new.md` › Insumo).

### Componentização
| Componente                 | Tipo    | Onde é usado |
| -------------------------- | ------- | ------------ |
| `app-supply-option-filter` | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-supply-option-filter.md`) |
| `app-supply-option-card`   | Interno | Um por insumo da página atual, com "Selecionar" (`app-supply-option-card.md`) |
| `p-selectButton`           | Externo | Abas Material, Equipamento e Tipo de Equipamento |
| `p-button`                 | Externo | Botões "Filtros" e "Atualizar" |
| `p-skeleton`               | Externo | Cards enquanto a lista carrega |
| `p-paginator`              | Externo | Paginação dos insumos |

### Entradas e saídas
| Nome     | Tipo  | Descrição |
| -------- | ----- | --------- |
| `select` | Saída | Emitida ao clicar em "Selecionar" num insumo, com o insumo e o tipo dele. |

### Elementos

#### Abas de tipo do insumo
- **Tag:** `iclass.generic.label.material`, `portal.generic.label.model` e `portal.generic.label.model-type`
- **Componente:** `p-selectButton`, sempre com uma aba escolhida
- **CSS:** botões com 32px de altura (`:host ::ng-deep .p-selectbutton .p-button`)
- **Comportamento:** ao trocar de aba, mostra os insumos daquele tipo, com o filtro aplicado da
  aba, e volta para a página 1.
- **Regras:** começa em Material. Cada aba guarda o próprio filtro em edição e o aplicado; trocar
  de aba e voltar mantém os dois.

#### Botão "Filtros"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-filter`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, abre ou fecha o painel de filtro.
- **Regras:** com o painel aberto, o elemento que envolve o botão recebe `filter-toggle-active`, e
  o botão indica que está expandido (`aria-expanded`). O painel continua aberto ao trocar de aba,
  com os campos da nova aba.

#### Botão "Atualizar"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `p-button`
- **Ícone:** `pi pi-refresh`
- **CSS:** `btn--md btn--secondary header-btn`
- **Comportamento:** ao clicar, aplica o filtro em edição da aba atual, volta para a página 1 e
  recarrega a lista (estado Carregando).
- **Regras:** desabilitado enquanto a lista carrega.

#### Lista de insumos
- **Componente:** `app-supply-option-card`, um por insumo da página atual, com "Selecionar"
- **CSS:** `flex flex-column gap-2` (PrimeFlex)
- **Regras:** os insumos do tipo da aba que atendem ao filtro aplicado da aba, na ordem em que vêm.
- **Origem do dado:** materiais, equipamentos ou tipos de equipamento

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty`
- **Regras:** aparece quando nenhum insumo da aba atende ao filtro aplicado (ou a aba não tem insumos).

#### Paginador
- **Componente:** `p-paginator`
- **CSS:** contêiner `reduce-paginator-size mt-2` (PrimeFlex); paginador `bg-transparent` (PrimeFlex); alinhado à direita, com botões de 2rem
- **Comportamento:** ao trocar de página, mostra os insumos daquela página.
- **Regras:** 3 insumos por página; só aparece com mais de 3; volta para a página 1 ao trocar de
  aba e no "Atualizar".

### Layout
Um quadro de fundo azul-claro e borda azul (`.picker`), em coluna:

1. **Barra (`flex align-items-center justify-content-between gap-3 mb-3` (PrimeFlex)):** abas à esquerda; "Filtros" e "Atualizar" à direita (`flex gap-2` (PrimeFlex)).
2. **Filtro:** painel (quando aberto) e chips, um abaixo do outro (`flex flex-column gap-2 mb-2` (PrimeFlex)).
3. **Lista** de cards, um abaixo do outro (`flex flex-column gap-2` (PrimeFlex)).
4. **Paginador**, à direita.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.75rem` de altura (cantos de 10px) no lugar dos cards; "Atualizar" desabilitado; sem paginador |
| Com resultados | Há insumos da aba que atendem ao filtro | Cards da página atual e, com mais de 3, o paginador |
| Sem resultado | Nenhum insumo da aba atende ao filtro, ou a aba não tem insumos | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Erro | A carga dos insumos falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
| Classe                                    | Definição |
| ----------------------------------------- | --------- |
| .picker                                   | padding: 0.75rem;<br>border: 1px solid #89B4FA;<br>border-radius: 10px;<br>background: #F5F9FF; |
| :host ::ng-deep .p-selectbutton .p-button | height: 32px;<br>padding: 0 12px;<br>font-family: 'Geist', sans-serif;<br>font-size: 13px;<br>font-weight: 500; |
