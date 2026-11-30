# app-supply-option-card

### Aplicação
Card de um insumo (material, equipamento ou tipo de equipamento) na escolha do insumo do "Novo
Insumo Sugerido". Os campos mudam conforme o tipo do insumo. É usado em dois lugares de
`app-suggested-supply-new`:

- na lista de escolha (`app-supply-picker`), um por insumo da página atual, com o botão "Selecionar";
- depois da escolha, uma vez, mostrando o insumo escolhido, sem "Selecionar".

### Entradas e saídas
| Nome         | Tipo    | Descrição |
| ------------ | ------- | --------- |
| `option`     | Entrada | O insumo exibido, com o tipo. Obrigatória. |
| `selectable` | Entrada | Mostra o botão "Selecionar". Padrão: sim. |
| `select`     | Saída   | Emitida ao clicar em "Selecionar", com o insumo. |

### Elementos

#### Campos do insumo
Pares de rótulo e valor, conforme o tipo do insumo, nesta ordem:

| Tipo do insumo      | Campo                            | Tag do rótulo                                 | Origem do dado                                                          |
| ------------------- | -------------------------------- | --------------------------------------------- | ----------------------------------------------------------------------- |
| Material            | Código                           | `portal.generic.label.code`                   | `DTO:code` do material                                                  |
| Material            | Descrição                        | `iclass.generic.label.description`            | `DTO:description` do material                                           |
| Material            | Unidade de medida                | `portal.generic.label.unit`                   | `DTO:unit` do material                                                  |
| Material            | Categoria                        | `portal.generic.label.category`               | `DTO:category` do material                                              |
| Equipamento         | Código                           | `portal.generic.label.code`                   | `DTO:code` do equipamento                                               |
| Equipamento         | Descrição                        | `iclass.generic.label.description`            | `DTO:description` do equipamento                                        |
| Equipamento         | Descrição do tipo de equipamento | `iclass.generic.label.model-type-description` | descrição do tipo de equipamento referenciado por `DTO:equipmentTypeId` |
| Tipo de equipamento | Descrição                        | `iclass.generic.label.description`            | `DTO:description` do tipo de equipamento                                |

- **CSS:** grade `.option-card__fields`; rótulo `card-label`; valor `card-input`, truncado com reticências em uma linha
- **Regras:** valor vazio exibe `--` (a descrição sempre tem valor).

#### Botão "Selecionar"
- **Tag:** `iclass.generic.label.select-supply`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`; botão preenchido
- **Comportamento:** ao clicar, emite o insumo (`select`).
- **Regras:** só aparece com `selectable`.

#### Botão "Abrir"
- **Tag:** — (só ícone, sem tooltip nem aria-label, por decisão do time)
- **Ícone:** `pi pi-window-maximize`
- **CSS:** `.option-card__open`
- **Comportamento:** ao clicar, abre o insumo (material, equipamento ou tipo de equipamento) numa
  nova aba do navegador.

### Layout
O card (`.option-card reg-card`) é uma linha centralizada na vertical:

1. **Campos**, ocupando o espaço livre, numa grade de 4 colunas iguais; equipamento usa 3 e tipo de
   equipamento usa 1, e as colunas restantes ficam vazias.
2. **Ações**, à direita: "Selecionar" (quando houver) e "Abrir".

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Material | Insumo do tipo material | Código, Descrição, Unidade de medida e Categoria |
| Equipamento | Insumo do tipo equipamento | Código, Descrição e Descrição do tipo de equipamento |
| Tipo de equipamento | Insumo do tipo tipo de equipamento | Descrição |
| Na lista de escolha | `selectable` | "Selecionar" e "Abrir" |
| Insumo escolhido | Sem `selectable` | Só "Abrir" |

### CSS
| Classe                  | Definição                                                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| .option-card            | display: flex;<br>align-items: center;<br>gap: 1rem;<br>padding: 0.5rem 0.75rem 0.5rem 1rem;                                 |
| .option-card__fields    | flex: 1;<br>min-width: 0;<br>margin: 0;<br>display: grid;<br>grid-template-columns: repeat(4, minmax(0, 1fr));<br>gap: 1rem; |
| .option-card__fields dd | margin: 0.25rem 0 0;<br>overflow: hidden;<br>text-overflow: ellipsis;<br>white-space: nowrap;                                |
| .option-card__actions   | display: flex;<br>align-items: center;<br>gap: 1rem;                                                                         |
| .option-card__open      | border: none;<br>background: none;<br>font: inherit;<br>cursor: pointer;<br>padding: 0.25rem;<br>color: var(--text-color);   |
