# app-so-type-card

### Aplicação
Card que representa um Tipo OS na lista. Mostra os dados do Tipo OS em pares de rótulo e valor
e tem o botão "Abrir", que leva à home do registro. É usado em `app-so-type-list`, uma vez para
cada Tipo OS da página atual.

### Componentização
| Componente                            | Tipo    | Onde é usado |
| ------------------------------------- | ------- | ------------ |
| `app-icl-generic-navigation-handler`  | Externo | Botão "Abrir", à direita do card |

### Entradas e saídas
| Nome     | Tipo    | Descrição |
| -------- | ------- | --------- |
| `soType` | Entrada | O Tipo OS exibido, com as referências já resolvidas em nomes. Obrigatória. |

### Elementos

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **CSS:** rótulo `card-label`; valor `card-input white-space-nowrap overflow-hidden text-overflow-ellipsis` (PrimeFlex); truncado com reticências em uma linha
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** `DTO:code`

#### Resumo
- **Tag:** `portal.generic.label.summary` (rótulo)
- **CSS:** igual ao Código
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** `DTO:summary`

#### Tipo OS Tipo
- **Tag:** `iclass.generic.label.so-type-type` (rótulo)
- **CSS:** igual ao Código
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** o nome do Tipo OS Tipo referenciado por `DTO:typeId`

#### Tipo OS Descrição
- **Tag:** `iclass.generic.label.so-type-description` (rótulo)
- **CSS:** igual ao Código
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** o nome da Tipo OS Descrição referenciada por `DTO:descriptionId`

#### Tipo OS Tecnologia
- **Tag:** `iclass.generic.label.so-type-technology` (rótulo)
- **CSS:** igual ao Código
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** o nome da Tipo OS Tecnologia referenciada por `DTO:technologyId`

#### Tipo OS Detalhe
- **Tag:** `iclass.generic.label.so-type-detail` (rótulo)
- **CSS:** igual ao Código
- **Regras:** sem valor, exibe `--`.
- **Origem do dado:** o nome do Tipo OS Detalhe referenciado por `DTO:detailId`

#### Classe de OS
- **Tag:** `portal.generic.label.service-class` (rótulo)
- **CSS:** igual ao Código
- **Regras:** Tipo OS sem classe exibe `--`.
- **Origem do dado:** o nome da Classe de OS referenciada por `DTO:classId`

#### Tipo de Classe OS
- **Tag:** `iclass.generic.label.so-class-type` (rótulo); o valor exibe a tag do tipo, conforme a tabela abaixo
- **CSS:** igual ao Código
- **Regras:** vem da Classe de OS do Tipo OS e não é escolhido no Tipo OS. Sem classe, exibe `--`.
- **Origem do dado:** o tipo da Classe de OS referenciada por `DTO:classId` (enum)

| Valor        | Significado | Tag exibida                |
| ------------ | ----------- | -------------------------- |
| installation | Instalação  | `tipoClasseOS.instalacao`  |
| corrective   | Corretiva   | `tipoClasseOS.corretiva`   |
| preventive   | Preventiva  | `tipoClasseOS.preventiva`  |

#### Requer
- **Tag:** `iclass.generic.label.so-type-requires` (rótulo); o valor exibe a tag do requisito, conforme a tabela abaixo
- **CSS:** igual ao Código
- **Regras:** é definido fora do cadastro do Tipo OS e só aparece em leitura. Sem valor, exibe `--`.
- **Origem do dado:** `DTO:requires` (enum)

| Valor           | Significado                  | Tag exibida                          |
| --------------- | ---------------------------- | ------------------------------------ |
| installation    | Exige instalação             | `portal.sohome.label.installation`   |
| uninstallation  | Exige desinstalação          | `portal.sohome.label.uninstallation` |
| installed-asset | Exige ativo instalado no endereço | `iclass.generic.label.installed-asset-at-address` |

#### Botão "Abrir"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Componente:** `app-icl-generic-navigation-handler` (aparência e comportamento interno são os dele), com o destino `/so-types/:id` e o código do Tipo OS como nome do registro
- **Ícone:** `pi pi-window-maximize`
- **Comportamento:** ao clicar, abre a home do Tipo OS na mesma aba (`/so-types/:id`; ver `../README.md` › Páginas › Home). O botão não mostra carregamento: tratar o registro que não existe é da home.

### Layout
O card é uma linha (`reg-card flex align-items-center px-3 py-2` (PrimeFlex)) com duas partes:

1. **Dados (`flex-1 min-w-0 flex flex-column gap-2` (PrimeFlex)):** duas linhas de colunas de
   larguras iguais (`grid grid-nogutter`, cada coluna `col flex flex-column gap-1 min-w-0 pr-3`
   (PrimeFlex)), com o rótulo acima do valor:
   - linha 1: Código, Resumo, Tipo OS Tipo, Tipo OS Descrição, Tipo OS Tecnologia;
   - linha 2: Tipo OS Detalhe, Classe de OS, Tipo de Classe OS, Requer e uma quinta coluna vazia,
     que mantém as colunas alinhadas com as da linha 1.
2. **Ação (`flex-shrink-0 flex justify-content-end` (PrimeFlex)):** botão "Abrir", à direita,
   centralizado na vertical.

### Estados
| Estado      | Quando | O que deve ser exibido |
| ----------- | ------ | ---------------------- |
| Padrão      | Sempre | Os nove pares de rótulo e valor e o botão "Abrir" |
| Hover/foco  | Ponteiro ou foco no botão "Abrir" | Realce do botão, que é o do `app-icl-generic-navigation-handler`; o card não muda |
| Campo vazio | O Tipo OS não tem o valor (ex.: sem Classe de OS ou sem Requer) | `--` no lugar do valor |

### CSS
| Classe | Definição |
| ------ | --------- |
| :host  | display: block; |
