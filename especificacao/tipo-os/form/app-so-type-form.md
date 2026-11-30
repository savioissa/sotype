# app-so-type-form

### Aplicação
Corpo do formulário do Tipo OS: Código, Resumo, os quatro campos da combinação única (Tipo OS
Tipo, Descrição, Tecnologia e Detalhe) e a Classe de OS. É usado por duas páginas:

- **Criação** (`../create/app-so-type-new.md`): sempre em edição, começando vazio.
- **Home**, aba Cadastro (`../home/app-so-type-home.md`): em Somente leitura com os valores
  salvos; em edição depois do "Editar", com o rascunho da edição.

O formulário não salva nada e não tem botões: os botões e as regras de salvamento são das páginas.
O Requer do Tipo OS não aparece aqui, porque é definido fora do cadastro.

### Componentização
| Componente                      | Tipo    | Onde é usado |
| ------------------------------- | ------- | ------------ |
| `app-so-type-uniqueness-notice` | Interno | Aviso de unicidade, abaixo de Código e Resumo, só em edição (`app-so-type-uniqueness-notice.md`) |
| `p-dropdown`                    | Externo | Tipo OS Tipo, Tipo OS Descrição, Tipo OS Tecnologia, Tipo OS Detalhe e Classe de OS |

### Entradas e saídas
| Nome          | Tipo    | Descrição |
| ------------- | ------- | --------- |
| `value`       | Entrada | Valores exibidos: código, resumo e o identificador de cada referência. Sem valor, o formulário fica vazio. |
| `readonly`    | Entrada | Somente leitura: campos desabilitados e sem o aviso de unicidade. Padrão: não. |
| `currentId`   | Entrada | Identificador do Tipo OS em edição, que não conta como combinação repetida dele mesmo. Na criação, não é informado. |
| `valueChange` | Saída   | Emitida a cada alteração de campo, com todos os valores do formulário. |

### Elementos

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **Componente:** `pInputText`, sem preenchimento automático do navegador
- **CSS:** rótulo `t-label-field required`; campo `ui-input w-full` (PrimeFlex)
- **Comportamento:** a cada caractere, emite os valores (`valueChange`).
- **Regras:** obrigatório (o asterisco vem de `required`); até 60 caracteres (o campo não aceita mais);
  conta como vazio se tiver só espaços. Em somente leitura, desabilitado.
- **Origem do dado:** `DTO:code`

#### Resumo
- **Tag:** `portal.generic.label.summary` (rótulo)
- **Componente:** `pInputText`, sem preenchimento automático do navegador
- **CSS:** igual ao Código
- **Comportamento:** igual ao Código.
- **Regras:** obrigatório; até 100 caracteres; conta como vazio se tiver só espaços. Em somente
  leitura, desabilitado.
- **Origem do dado:** `DTO:summary`

#### Aviso de unicidade
- **Componente:** `app-so-type-uniqueness-notice`
- **Regras:**
  - Só aparece em edição; em somente leitura, não existe.
  - Estado `info` enquanto algum dos quatro campos da combinação está vazio.
  - Com os quatro preenchidos: `error` se outro Tipo OS já tem a mesma combinação; `success` se
    nenhum tem. O próprio Tipo OS em edição (`currentId`) não conta.
  - É reavaliado a cada alteração de um dos quatro campos.

#### Campos de referência: Tipo OS Tipo, Tipo OS Descrição, Tipo OS Tecnologia, Tipo OS Detalhe e Classe de OS
Cinco campos iguais, nesta ordem, cada um com o rótulo acima de uma lista de escolha única.

| Campo              | Tag do rótulo                        | Opções | Origem do valor salvo |
| ------------------ | ------------------------------------ | ------ | --------------------- |
| Tipo OS Tipo       | `iclass.generic.label.so-type-type`           | Tipos OS Tipo cadastrados, pelo nome | `DTO:typeId` |
| Tipo OS Descrição  | `iclass.generic.label.so-type-description`    | Tipos OS Descrição cadastrados, pelo nome | `DTO:descriptionId` |
| Tipo OS Tecnologia | `iclass.generic.label.so-type-technology`     | Tipos OS Tecnologia cadastrados, pelo nome | `DTO:technologyId` |
| Tipo OS Detalhe    | `iclass.generic.label.so-type-detail`         | Tipos OS Detalhe cadastrados, pelo nome | `DTO:detailId` |
| Classe de OS       | `portal.generic.label.service-class` | Classes de OS cadastradas, pelo nome | `DTO:classId` |

- **Tag:** placeholder `portal.generic.placeholder.select`
- **Componente:** `p-dropdown`, largura total, com busca pelo nome da opção
- **CSS:** rótulo `t-label-field required`
- **Comportamento:** ao escolher uma opção, emite os valores (`valueChange`). Os quatro primeiros
  também reavaliam o aviso de unicidade.
- **Regras:**
  - Todos obrigatórios; o valor salvo é o identificador da opção, e a lista exibe o nome.
  - As opções aparecem na ordem em que vêm do cadastro de cada referência.
  - Sem escolha, mostram o placeholder.
  - Em somente leitura, desabilitados.
  - Classe de OS obrigatória vale também para Tipos OS que estão sem classe.
- **Origem do dado:** opções de cada campo

### Layout
Grade de duas colunas (`grid`, cada campo em `col-6 flex flex-column gap-2` (PrimeFlex)), com o
rótulo acima do campo:

1. Código e Resumo, lado a lado.
2. Aviso de unicidade, na largura toda (`col-12` (PrimeFlex)), só em edição.
3. Tipo OS Tipo e Tipo OS Descrição.
4. Tipo OS Tecnologia e Tipo OS Detalhe.
5. Classe de OS, na coluna da esquerda.

Em somente leitura, a linha 2 não existe e as demais sobem.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Edição | Criação, ou home depois do "Editar" | Campos habilitados e o aviso de unicidade |
| Somente leitura | Home fora da edição | Campos desabilitados com os valores salvos; sem o aviso de unicidade |
| Campo com erro | Combinação já usada por outro Tipo OS | Aviso de unicidade no estado `error`; os campos não mudam de cor. Campos obrigatórios vazios não mostram erro: só deixam o botão de salvar da página desabilitado |

### CSS
| Classe | Definição |
| ------ | --------- |
| :host  | display: block; |
