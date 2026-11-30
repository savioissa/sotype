# app-suggested-supply-table

### Aplicação
Tabela, só de leitura, com os insumos sugeridos de um conjunto. Aparece dentro de
`app-suggested-supply-set-card` quando o card está expandido, abaixo da linha do card, em todos os
lugares onde o card é usado (seção Conjunto de Insumos sugeridos e painel de vincular conjunto).

### Entradas e saídas
| Nome                | Tipo    | Descrição |
| ------------------- | ------- | --------- |
| `suggestedSupplies` | Entrada | Os insumos sugeridos do conjunto, com o insumo de cada um já resolvido. Obrigatória. |

### Elementos

#### Cabeçalho da tabela
Sete colunas, nesta ordem:

| Coluna              | Tag                                    | Alinhamento |
| ------------------- | -------------------------------------- | ----------- |
| Insumo Sugerido     | `iclass.generic.label.suggested-supply` | esquerda |
| Tipo                | `portal.generic.label.type`            | esquerda |
| Código              | `portal.generic.label.code`            | esquerda |
| Descrição do Insumo | `iclass.generic.label.supply-description` | esquerda |
| Inferior            | `iclass.generic.label.lower-quantity-short`            | direita |
| Superior            | `iclass.generic.label.upper-quantity-short`            | direita |
| Sugerido            | `iclass.generic.label.suggested-quantity-short`        | direita |

- **CSS:** `.supply-table th`; colunas numéricas `text-right` (PrimeFlex)

#### Linha de insumo sugerido
Uma linha por insumo sugerido do conjunto, na ordem do conjunto, sem paginação.

- **CSS:** `.supply-table td`; colunas numéricas `text-right` (PrimeFlex)
- **Regras:**
  - **Insumo Sugerido:** código do insumo sugerido, seguido do ícone "Abrir" (ver abaixo).
  - **Tipo:** tag do tipo do insumo (ver Tabela de tipo do insumo).
  - **Código:** código do material ou do equipamento; tipo de equipamento não tem código e exibe `--`.
  - **Descrição do Insumo:** descrição do insumo; material acrescenta " - " e a unidade de medida
    (ex.: "Cabo drop - M").
  - **Inferior, Superior e Sugerido:** números inteiros com separador de milhar sempre no formato
    pt-BR (ex.: 1.000), em qualquer idioma, por decisão do time; sem unidade. Sugerido em negrito.

**Tabela de tipo do insumo.** Todo insumo sugerido tem exatamente um insumo, que é um material, um
equipamento ou um tipo de equipamento:

| Valor          | Significado         | Tag exibida                             | Tem código | Tem unidade |
| -------------- | ------------------- | --------------------------------------- | ---------- | ----------- |
| material       | Material            | `iclass.generic.label.material`         | sim        | sim         |
| equipment      | Equipamento         | `portal.generic.label.model`      | sim        | não         |
| equipment-type | Tipo de equipamento | `portal.generic.label.model-type` | não        | não         |

#### Ícone "Abrir" do insumo sugerido
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Ícone:** `pi pi-window-maximize`
- **CSS:** `text-xs ml-1` (PrimeFlex); pequeno, à direita do código
- **Comportamento:** ao clicar, abre o insumo sugerido numa nova aba do navegador.

### Layout
Tabela de largura total, com borda fina e fundo cinza no cabeçalho (`.supply-table`). Separada
da linha do card por um pequeno espaço, dado pelo card.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Com insumos | Sempre (todo conjunto tem pelo menos 1 insumo sugerido) | Cabeçalho e uma linha por insumo sugerido |

### CSS
| Classe                 | Definição |
| ---------------------- | --------- |
| :host                  | display: block; |
| .supply-table          | width: 100%;<br>border-collapse: collapse;<br>border: 1px solid #E5E7EB;<br>font-family: 'Geist', sans-serif;<br>font-size: 12px;<br>color: #212121; |
| .supply-table th       | padding: 6px 8px;<br>background: #F1F2F4;<br>font-weight: 400;<br>color: #6A7282;<br>text-align: left; |
| .supply-table td       | padding: 6px 8px;<br>border-top: 1px solid #E5E7EB; |
