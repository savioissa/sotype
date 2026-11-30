# Entidades do projeto

Última atualização: 2026-11-30 08:09

## Relacionamentos

| Entidade | Relaciona com | Cardinalidade | Descrição |
|---|---|---|---|
| `soType` | `soTypeType` | N:1 | Cada `soType` referencia um `soTypeType`. |
| `soType` | `soTypeDescription` | N:1 | Cada `soType` referencia uma `soTypeDescription`. |
| `soType` | `soTypeTechnology` | N:1 | Cada `soType` referencia uma `soTypeTechnology`. |
| `soType` | `soTypeDetail` | N:1 | Cada `soType` referencia um `soTypeDetail`. |
| `soType` | `soClass` | N:1 | Cada `soType` pertence a uma `soClass`, de onde vem o tipo de classe exibido. |
| `soType` | `suggestedSupply` | N:N | Um `soType` pode ter vários `suggestedSupply` vinculados, e um `suggestedSupply` existe sozinho e pode estar vinculado a vários `soType`. |
| `soType` | `suggestedSupplySet` | N:N | Um `soType` pode ter vários `suggestedSupplySet` vinculados, e um `suggestedSupplySet` existe sozinho e pode estar vinculado a vários `soType`; o vínculo é independente do vínculo avulso de `suggestedSupply`. |
| `suggestedSupplySet` | `suggestedSupply` | N:N | Um `suggestedSupplySet` agrupa um ou mais `suggestedSupply` já cadastrados, com as quantidades que eles já têm, e um mesmo `suggestedSupply` pode fazer parte de vários `suggestedSupplySet`. |
| `suggestedSupply` | `material` | N:1 | Um `suggestedSupply` pode referenciar um `material`. |
| `suggestedSupply` | `equipment` | N:1 | Um `suggestedSupply` pode referenciar um `equipment`. |
| `suggestedSupply` | `equipmentType` | N:1 | Um `suggestedSupply` pode referenciar um `equipmentType`. |
| `equipment` | `equipmentType` | N:1 | Cada `equipment` pertence a um `equipmentType`. |

## `equipment`

Aparece em: cadastro de `suggestedSupply` (seleção do insumo, aba Equipamento).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `code` | texto | — | ⚠ | — | — |
| `description` | texto | — | ⚠ | — | — |
| `equipmentTypeId` | referência → `equipmentType` | — | ⚠ | — | — |

## `equipmentType`

Aparece em: cadastro de `suggestedSupply` (seleção do insumo, aba Tipo de Equipamento), seleção de `equipment`.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `description` | texto | — | ⚠ | — | — |

## `material`

Aparece em: cadastro de `suggestedSupply` (seleção do insumo, aba Material), card de `suggestedSupply`.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `code` | texto | — | ⚠ | — | — |
| `description` | texto | — | ⚠ | — | — |
| `unit` | texto | — | ⚠ | — | — |
| `category` | texto | — | ⚠ | — | — |

## `soClass`

Aparece em: cadastro de `soType` (seleção), lista e filtros de `soType` (tipo de classe).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `name` | texto | — | ⚠ | — | — |
| `classType` | enum | — | sim | — | `installation`, `corrective`, `preventive` |

## `soType`

Aparece em: lista, cadastro, home.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `code` | texto | — | sim | até 60 caracteres | — |
| `summary` | texto | — | sim | até 100 caracteres | — |
| `typeId` | referência → `soTypeType` | — | sim | — | — |
| `descriptionId` | referência → `soTypeDescription` | — | sim | — | — |
| `technologyId` | referência → `soTypeTechnology` | — | sim | — | — |
| `detailId` | referência → `soTypeDetail` | — | sim | — | — |
| `classId` | referência → `soClass` | — | sim | — | — |
| `requires` | enum | — | não | somente leitura (definido fora do cadastro) | `installation`, `uninstallation`, `installed-asset` |
| `suggestedSupplyIds` | lista de `suggestedSupply` | — | não | — | — |
| `suggestedSupplySetIds` | lista de `suggestedSupplySet` | — | não | — | — |

## `soTypeDescription`

Aparece em: cadastro de `soType` (seleção), home de `soType` (link).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `name` | texto | — | ⚠ | — | — |

## `soTypeDetail`

Aparece em: cadastro de `soType` (seleção), home de `soType` (link).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `name` | texto | — | ⚠ | — | — |

## `soTypeTechnology`

Aparece em: cadastro de `soType` (seleção), home de `soType` (link).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `name` | texto | — | ⚠ | — | — |

## `soTypeType`

Aparece em: cadastro de `soType` (seleção), home de `soType` (link).

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `name` | texto | — | ⚠ | — | — |

## `suggestedSupply`

Aparece em: home de `soType` (aba Insumos sugeridos), cadastro de `suggestedSupply`, vínculo com `soType`.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `code` | texto | — | sim | até 60 caracteres | — |
| `materialId` | referência → `material` | — | não | exatamente um entre `materialId`, `equipmentId` e `equipmentTypeId` | — |
| `equipmentId` | referência → `equipment` | — | não | exatamente um entre `materialId`, `equipmentId` e `equipmentTypeId` | — |
| `equipmentTypeId` | referência → `equipmentType` | — | não | exatamente um entre `materialId`, `equipmentId` e `equipmentTypeId` | — |
| `lowerQuantity` | número inteiro | `1.000` (milhar pt-BR em todos os idiomas) | sim | maior que 0; menor ou igual a `suggestedQuantity` | — |
| `upperQuantity` | número inteiro | `1.000` (milhar pt-BR em todos os idiomas) | sim | maior que 0; maior ou igual a `suggestedQuantity` | — |
| `suggestedQuantity` | número inteiro | `1.000` (milhar pt-BR em todos os idiomas) | sim | maior que 0; entre `lowerQuantity` e `upperQuantity` | — |

## `suggestedSupplySet`

Aparece em: home de `soType` (aba Insumos sugeridos, seção Conjunto de Insumos sugeridos), cadastro de `suggestedSupplySet`, vínculo com `soType`.

| Atributo | Tipo | Formato | Obrigatório | Limites | Valores possíveis |
|---|---|---|---|---|---|
| `id` | número inteiro | — | sim | — | — |
| `code` | texto | — | sim | até 60 caracteres | — |
| `status` | enum | — | sim | — | `active`, `inactive` |
| `suggestedSupplyIds` | lista de `suggestedSupply` | — | sim | pelo menos 1 | — |

## Pendências

| Entidade | Item | Dúvida ou conflito | Opções ou versões | Desde |
|---|---|---|---|---|
| `soClass`, `soTypeType`, `soTypeDescription`, `soTypeTechnology`, `soTypeDetail` | `name` | É obrigatório? (entidades secundárias, sem pergunta nesta rodada) | sim / não | 2026-11-27 |
| `material`, `equipment`, `equipmentType` | `code`, `description`, `unit`, `category`, `equipmentTypeId` | São obrigatórios? (entidades secundárias, sem pergunta nesta rodada) | sim / não | 2026-11-27 |
