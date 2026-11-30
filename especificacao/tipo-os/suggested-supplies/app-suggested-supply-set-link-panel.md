# app-suggested-supply-set-link-panel

### Aplicação
Painel "Vincular Conjunto de insumo sugerido", que abre dentro da seção Conjunto de Insumos
sugeridos de `app-so-type-suggested-supply-sets`, acima da lista, ao escolher "Vincular Conjunto
de insumo sugerido" no menu "Adicionar". Lista os conjuntos já cadastrados que ainda não estão
vinculados ao Tipo OS, com seleção múltipla, filtro e paginação. Conjuntos inativos também
aparecem e podem ser vinculados. O painel não grava nada: entrega os marcados ao pai.

### Componentização
| Componente                      | Tipo    | Onde é usado |
| ------------------------------- | ------- | ------------ |
| `app-supply-set-filter`         | Interno | Duas instâncias: o painel, com o botão "Filtros" ligado, e a linha de chips, com filtro preenchido (`app-supply-set-filter.md`) |
| `app-suggested-supply-set-card` | Interno | Um por conjunto da página atual, no modo selecionável (`app-suggested-supply-set-card.md`) |
| `p-button`                      | Externo | Botões "Filtros", "Atualizar", "Cancelar" e "Vincular (n)" |
| `p-skeleton`                    | Externo | Cards enquanto a lista carrega |
| `p-paginator`                   | Externo | Paginação |

### Entradas e saídas
| Nome         | Tipo    | Descrição |
| ------------ | ------- | --------- |
| `candidates` | Entrada | Os conjuntos que ainda não estão vinculados ao Tipo OS. Obrigatória. Ao mudar, a lista volta para a página 1. |
| `link`       | Saída   | Emitida ao clicar em "Vincular (n)", com os conjuntos marcados. |
| `cancel`     | Saída   | Emitida ao clicar em "Cancelar". |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.select-supply-sets`
- **CSS:** `t-title-sm m-0` (PrimeFlex); h3

#### Botões "Filtros", "Atualizar" e "Cancelar"
- **Regras:** iguais aos do painel de vincular insumo sugerido (ver
  `app-suggested-supply-link-panel.md` › Botão "Filtros", Botão "Atualizar" e Botão "Cancelar").

#### Botão "Vincular (n)"
- **Tag:** `iclass.generic.label.link-count`, com a quantidade de conjuntos marcados no parâmetro `{0}`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `link` com os conjuntos marcados. O envio, o carregamento e
  os toasts são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:** segue as mesmas regras do "Vincular (n)" de insumos sugeridos (ver
  `app-suggested-supply-link-panel.md` › Botão "Vincular (n)"), trocando insumos sugeridos por
  conjuntos.

#### Lista de conjuntos
- **Componente:** `app-suggested-supply-set-card`, no modo selecionável, recolhido, um por conjunto da página atual
- **CSS:** `flex flex-column gap-2` (PrimeFlex)
- **Comportamento:** ao marcar ou desmarcar a caixa de um card, o conjunto entra ou sai da
  seleção, e o "Vincular (n)" atualiza a quantidade. A seta do card abre a tabela dos insumos
  sugeridos dele.
- **Regras:** os candidatos que atendem ao filtro aplicado, na ordem em que vêm. Nenhum começa marcado.
- **Origem do dado:** conjuntos não vinculados ao Tipo OS

#### Mensagem de sem resultado
- **Tag:** `portal.generic.results-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty`
- **Regras:** há candidatos, mas nenhum atende ao filtro aplicado.

#### Mensagem de nada a vincular
- **Tag:** `iclass.generic.label.no-supply-sets-to-link`
- **CSS:** `req-empty`; sem ícone
- **Regras:** todos os conjuntos cadastrados já estão vinculados ao Tipo OS.

#### Paginador
- **Regras:** igual ao do painel de vincular insumo sugerido (ver `app-suggested-supply-link-panel.md` › Paginador).

### Layout
O mesmo quadro do painel de vincular insumo sugerido (ver `app-suggested-supply-link-panel.md` ›
Layout), com o título deste painel e cards de conjunto: "Cancelar" e "Vincular (n)" no cabeçalho, e
"Filtros" e "Atualizar" na linha abaixo, alinhados à direita.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Carregando | Depois do "Atualizar", até a lista chegar | 3 skeletons de `3.25rem` de altura (cantos de 10px) no lugar dos cards; sem paginador |
| Com resultados | Há candidatos que atendem ao filtro | Cards selecionáveis e, com mais de 3, o paginador |
| Sem resultado | Há candidatos, nenhum atende ao filtro | Ícone `pi pi-search` e `portal.generic.results-not-found` |
| Nada a vincular | Todos os conjuntos já estão vinculados | `iclass.generic.label.no-supply-sets-to-link` |
| Com seleção | Pelo menos um marcado | "Vincular (n)" habilitado, com a quantidade |
| Erro | A carga dos candidatos falhou | Toast de erro `iclass.generic.label.error-load-list`; a lista fica como estava |

### CSS
Usa as classes do quadro de seleção (ver `app-suggested-supply-link-panel.md` › CSS).
