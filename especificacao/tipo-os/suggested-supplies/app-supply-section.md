# app-supply-section

### Aplicação
Seção recolhível da aba Insumos sugeridos: cabeçalho com seta, título e quantidade, ações à
direita e o corpo abaixo. É a moldura das duas seções da aba, Insumos sugeridos (em
`app-so-type-suggested-supplies`) e Conjunto de Insumos sugeridos (em
`app-so-type-suggested-supply-sets`). As ações e o corpo são entregues pela seção que a usa; a
moldura só os posiciona e recolhe.

### Entradas e saídas
| Nome             | Tipo    | Descrição |
| ---------------- | ------- | --------- |
| `heading`        | Entrada | Título da seção, já traduzido. Obrigatória. |
| `count`          | Entrada | Quantidade exibida entre parênteses ao lado do título. Padrão: 0. |
| `expanded`       | Entrada | Se a seção está aberta. Padrão: sim. |
| `expandedChange` | Saída   | Emitida ao abrir ou recolher, com o novo valor. |

### Elementos

#### Seta, título e quantidade
- **Ícone:** `pi pi-chevron-down` (aberta) ou `pi pi-chevron-right` (recolhida)
- **CSS:** botão `.supply-section__toggle`; título `.supply-section__title`; quantidade `.supply-section__count`
- **Comportamento:** ao clicar em qualquer ponto do botão (seta, título ou quantidade), abre ou recolhe o corpo.
- **Regras:** o título e a quantidade vêm da seção que usa; a quantidade aparece como "(n)". O
  botão indica se está aberto (`aria-expanded`). Recolher não muda o que está aberto no corpo
  (painéis, filtros e página).

#### Ações
- **CSS:** `.supply-section__actions`
- **Regras:** os botões que a seção que usa entregar, à direita do cabeçalho, visíveis com a seção
  aberta ou recolhida.

#### Corpo
- **CSS:** `.supply-section__body`
- **Regras:** o conteúdo que a seção que usa entregar; só existe com a seção aberta.

### Layout
Um quadro branco de borda cinza e cantos arredondados (`.supply-section`), em coluna:

1. **Cabeçalho (`.supply-section__header`):** seta, título e quantidade à esquerda; ações à
   direita. Com a seção aberta, uma linha cinza separa o cabeçalho do corpo.
2. **Corpo:** os itens um abaixo do outro, com espaço entre eles.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Aberta | Padrão | Seta para baixo, linha abaixo do cabeçalho e o corpo |
| Recolhida | Depois de clicar no título | Seta para a direita e só o cabeçalho, com as ações |

### CSS
| Classe | Definição |
| ------ | --------- |
| .supply-section | background: #FFFFFF;<br>border: 1px solid #E5E7EB;<br>border-radius: 10px; |
| .supply-section__header | display: flex;<br>align-items: center;<br>justify-content: space-between;<br>gap: 1rem;<br>padding: 0.5rem 0.75rem 0.5rem 0.5rem; |
| .supply-section__header--open | border-bottom: 1px solid #E5E7EB; |
| .supply-section__toggle | display: flex;<br>align-items: center;<br>gap: 0.75rem;<br>padding: 0.5rem;<br>border: none;<br>background: none;<br>font: inherit;<br>color: var(--text-color);<br>cursor: pointer; |
| .supply-section__toggle .pi | font-size: 0.875rem; |
| .supply-section__title, .supply-section__count | font-family: 'Geist', sans-serif;<br>font-size: 16px;<br>font-weight: 500;<br>color: #1F2937; |
| .supply-section__count | margin-left: 0.25rem; |
| .supply-section__actions | display: flex;<br>gap: 0.5rem; |
| .supply-section__body | display: flex;<br>flex-direction: column;<br>gap: 0.75rem;<br>padding: 0.75rem; |
