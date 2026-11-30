# app-so-type-summary-card

### Aplicação
Card lateral da home do Tipo OS, com o resumo do registro: o código em destaque e, abaixo, os
demais dados em pares de rótulo e valor. Fica à esquerda das abas, nas duas abas, e só exibe
dados (não tem ações). Depois de salvar uma edição, passa a mostrar os dados atualizados.

### Entradas e saídas
| Nome     | Tipo    | Descrição |
| -------- | ------- | --------- |
| `soType` | Entrada | O Tipo OS exibido, com as referências já resolvidas em nomes. Obrigatória. |

### Elementos

#### Rótulo da entidade
- **Tag:** `iclass.generic.label.so-type`
- **CSS:** `link-xs-strong`

#### Código
- **CSS:** `t-title-sm m-0` (PrimeFlex) `.so-type-summary__title`; h2; código longo quebra linha em qualquer ponto
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** `DTO:code`

#### Pares de rótulo e valor
Seis pares, nesta ordem, cada um com o rótulo acima do valor:

| Par           | Tag do rótulo                        | Valor | Origem do dado |
| ------------- | ------------------------------------ | ----- | -------------- |
| Resumo        | `portal.generic.label.summary`       | Resumo | `DTO:summary` |
| Tipo          | `portal.generic.label.type`          | Nome do Tipo OS Tipo | `DTO:typeId` |
| Descrição     | `iclass.generic.label.description`   | Nome da Tipo OS Descrição | `DTO:descriptionId` |
| Tecnologia    | `iclass.generic.label.so-type-technology-short` | Nome da Tipo OS Tecnologia | `DTO:technologyId` |
| Detalhe       | `iclass.generic.label.so-type-detail-short`   | Nome do Tipo OS Detalhe | `DTO:detailId` |
| Classe de OS  | `portal.generic.label.service-class` | Nome da Classe de OS | `DTO:classId` |

- **CSS:** cada par `kv`; rótulo `kv-k`; valor `kv-v m-0` (PrimeFlex)
- **Regras:** valor vazio exibe `--`. O card usa rótulos curtos ("Tipo", "Descrição", "Tecnologia",
  "Detalhe"), diferentes dos do formulário ("Tipo OS Tipo" etc.). Tipo de Classe OS e Requer não
  aparecem no card.

### Layout
Um card de altura total (`card-container-default-basic-layout h-full flex flex-column gap-3 p-3`
(PrimeFlex)), com 18rem de largura dada pela home, em coluna:

1. Rótulo da entidade e o código abaixo (`flex flex-column gap-1` (PrimeFlex)).
2. Os seis pares, um abaixo do outro (`flex flex-column gap-2 m-0` (PrimeFlex)).

### Estados
| Estado      | Quando | O que deve ser exibido |
| ----------- | ------ | ---------------------- |
| Padrão      | Tipo OS carregado | Rótulo, código e os seis pares |
| Campo vazio | O Tipo OS não tem o valor (ex.: sem Classe de OS) | `--` no lugar do valor |

### CSS
| Classe                  | Definição |
| ----------------------- | --------- |
| :host                   | display: block; |
| .so-type-summary__title | overflow-wrap: anywhere; |
