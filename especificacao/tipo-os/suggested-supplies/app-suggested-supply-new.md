# app-suggested-supply-new

### Aplicação
Painel "Novo Insumo Sugerido", que abre dentro da seção Insumos sugeridos de
`app-so-type-suggested-supplies`, acima da lista, ao escolher "Novo Insumo sugerido" no menu
"Adicionar". Tem os campos do insumo sugerido, a escolha do insumo e os botões "Cancelar" e
"Salvar". O painel não grava nada: entrega os valores ao pai, que cria o insumo sugerido e o
vincula ao Tipo OS (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).

### Componentização
| Componente               | Tipo    | Onde é usado |
| ------------------------ | ------- | ------------ |
| `app-supply-picker`      | Interno | Escolha do insumo, enquanto nenhum foi escolhido (`app-supply-picker.md`) |
| `app-supply-option-card` | Interno | Insumo escolhido, sem "Selecionar" (`app-supply-option-card.md`) |
| `p-inputNumber`          | Externo | Qtd. Sugerida, Qtd. Inferior e Qtd. Superior |
| `p-button`               | Externo | Botões "Cancelar" e "Salvar" |

### Entradas e saídas
| Nome     | Tipo    | Descrição |
| -------- | ------- | --------- |
| `value`  | Entrada | Valores iniciais. Padrão: tudo vazio. |
| `save`   | Saída   | Emitida ao clicar em "Salvar", com código, as três quantidades e o insumo escolhido. |
| `cancel` | Saída   | Emitida ao clicar em "Cancelar", dizendo se algum campo foi preenchido (o pai decide se pede confirmação). |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.new-suggested-supply-title`
- **CSS:** `t-title-sm m-0` (PrimeFlex); h3

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Comportamento:** ao clicar, emite `cancel` dizendo se algo foi preenchido.
- **Regras:** conta como preenchido: Código com algum caractere que não seja espaço, qualquer
  quantidade informada ou um insumo escolhido.

#### Botão "Salvar"
- **Tag:** `portal.generic.button.save`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:** ao clicar, emite `save` com os valores. O envio, o carregamento e os toasts
  são do pai (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes).
- **Regras:**
  - Habilitado só quando, ao mesmo tempo: Código tem algum caractere que não seja espaço; as três
    quantidades estão informadas e sem erro; e há um insumo escolhido. Sem tooltip quando
    desabilitado.
  - O que é salvo: Código sem espaços nas pontas; as três quantidades; e o insumo, como exatamente
    um entre material, equipamento e tipo de equipamento.

#### Código
- **Tag:** `portal.generic.label.code` (rótulo)
- **Componente:** `pInputText`, sem preenchimento automático do navegador
- **CSS:** rótulo `t-label-field required`; campo `.ss-new__input w-full` (PrimeFlex); campo compacto, com 32px de altura
- **Regras:** obrigatório; até 60 caracteres (o campo não aceita mais).

#### Quantidades: Qtd. Sugerida, Qtd. Inferior e Qtd. Superior
Três campos numéricos, nesta ordem.

| Campo         | Tag do rótulo                             |
| ------------- | ----------------------------------------- |
| Qtd. Sugerida | `iclass.generic.label.suggested-quantity` |
| Qtd. Inferior | `iclass.generic.label.lower-quantity`     |
| Qtd. Superior | `iclass.generic.label.upper-quantity`     |

- **Componente:** `p-inputNumber`, largura total, sem casas decimais, no formato pt-BR (separador
  de milhar com ponto), por decisão do time
- **CSS:** rótulo `t-label-field required`; campo `.ss-new__input w-full` (PrimeFlex); mensagem `.p-error`
- **Regras:**
  - Todas obrigatórias; números inteiros.
  - Validação, conferida a cada alteração; a mensagem aparece logo abaixo do campo, e o campo fica
    com a borda vermelha:

    | Erro | Em qual campo | Tag da mensagem |
    | ---- | ------------- | --------------- |
    | Valor zero ou negativo | No próprio campo | `iclass.generic.label.value-greater-than-zero` |
    | Superior menor que a Inferior (as duas maiores que zero) | Qtd. Superior | `iclass.generic.label.upper-quantity-below-lower` |
    | Sugerida fora do intervalo entre Inferior e Superior (com intervalo válido) | Qtd. Sugerida | `iclass.generic.label.suggested-quantity-out-of-range` |

  - Campo vazio não mostra erro; só mantém "Salvar" desabilitado.

#### Insumo
- **Tag:** `iclass.generic.label.supply` (rótulo); link "Alterar" `portal.generic.button.change`
- **Componente:** `app-supply-picker` (sem insumo escolhido) ou `app-supply-option-card` (com insumo escolhido)
- **CSS:** rótulo `t-label-field` com o texto em `required`; separador "|" em `.ss-new__divider mx-2` (PrimeFlex); link `.ss-new__link`, texto azul sem borda
- **Comportamento:** ao clicar em "Selecionar" num insumo do picker, o picker some e dá lugar ao
  card do insumo escolhido, e aparece o link "Alterar" ao lado do rótulo. Ao clicar em "Alterar",
  o insumo escolhido é removido e o picker volta, na aba Material, sem filtros.
- **Regras:** obrigatório; um insumo só.

### Layout
O painel (`insumo-layer`) é uma coluna:

1. **Cabeçalho** (`flex align-items-center justify-content-between gap-3` (PrimeFlex)): título à
   esquerda; "Cancelar" e "Salvar" à direita.
2. **Campos** numa grade de duas colunas (`grid`, cada campo em `col-6 flex flex-column gap-1`
   (PrimeFlex)): Código e Qtd. Sugerida; Qtd. Inferior e Qtd. Superior.
3. **Insumo**, na largura toda (`col-12` (PrimeFlex)): rótulo e, abaixo, o picker ou o card do
   insumo escolhido.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Padrão | Painel aberto | Campos vazios, o picker e "Salvar" desabilitado |
| Insumo escolhido | Depois do "Selecionar" | Card do insumo escolhido e o link "Alterar" no lugar do picker |
| Campo com erro | Quantidade inválida | Mensagem abaixo do campo e borda vermelha; "Salvar" desabilitado |
| Pronto para salvar | Tudo preenchido e sem erro | "Salvar" habilitado |
| Salvando | Depois do "Salvar", até a resposta | Carregamento no "Salvar"; "Cancelar" e "Salvar" desabilitados (ver `../README.md` › Páginas › Insumos sugeridos › Fluxo entre os componentes) |

### CSS
| Classe | Definição |
| ------ | --------- |
| :host | display: block; |
| .ss-new__divider | color: #9CA3AF; |
| .ss-new__link | border: none;<br>background: none;<br>padding: 0;<br>font: inherit;<br>color: #3B82F6;<br>cursor: pointer; |
| :host ::ng-deep .ss-new__input.p-inputtext | height: 32px;<br>padding: 0 8px;<br>border: 1px solid #D9DCE1;<br>border-radius: 4px;<br>font-family: 'Geist', sans-serif;<br>font-size: 13px;<br>color: #1F2937; |
| :host ::ng-deep .ss-new__input.p-inputtext:enabled:hover, :host ::ng-deep .ss-new__input.p-inputtext:enabled:focus | border-color: #3B82F6;<br>box-shadow: 0 0 0 3px #EFF6FF; |
| :host ::ng-deep p-inputnumber.ng-invalid.ng-dirty .ss-new__input.p-inputtext | border-color: #DC2626; |
| .p-error | font-family: 'Geist', sans-serif;<br>font-size: 12px; |
