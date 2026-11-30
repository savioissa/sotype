# app-so-type-new

### Aplicação
Contêiner da página de criação de Tipo OS (rota `/so-types/new`). Tem o cabeçalho com
"Cancelar" e "Salvar", entrega o formulário vazio a `app-so-type-form` e é dono das regras de
salvamento e da confirmação de descarte.

### Componentização
| Componente        | Tipo    | Onde é usado |
| ----------------- | ------- | ------------ |
| `app-so-type-form` | Interno | Corpo da página, sempre em edição (`../form/app-so-type-form.md`) |
| `p-button`        | Externo | Botões "Cancelar" e "Salvar" |
| `p-confirmDialog` | Externo | Confirmação de descarte, com 420px de largura, centralizada sobre a página |
| `p-toast`         | Externo | Mensagens de sucesso e de erro ao criar. O `p-toast` fica na raiz da aplicação, no canto superior direito, e pode cobrir os botões do cabeçalho enquanto estiver visível |

### Elementos

#### Título
- **Tag:** `iclass.generic.label.new-so-type`
- **CSS:** `page-header__title`; h1

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Comportamento:** ao clicar, com algum campo preenchido, pede a confirmação de descarte (ver
  Comportamentos); se o usuário confirmar, ou se nada foi preenchido, volta para a lista
  (`/so-types`; ver `../README.md` › Páginas › Lista).
- **Regras:** conta como preenchido: Código ou Resumo com algum caractere que não seja espaço, ou
  qualquer lista com uma opção escolhida.

#### Botão "Salvar"
- **Tag:** `portal.generic.button.save`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:**
  - Ao clicar, envia o Tipo OS. Durante o envio, o botão mostra carregamento e os botões
    "Cancelar" e "Salvar" ficam desabilitados.
  - No sucesso, mostra o toast de sucesso `iclass.generic.label.so-type-created` (sem texto, por 4
    segundos) e abre a home do Tipo OS criado (`/so-types/:id`; ver `../README.md` › Páginas ›
    Home), substituindo a criação no histórico do navegador: o voltar não reabre a criação.
  - Na falha, mostra o toast de erro `internal.error`, e a página fica como estava, com os campos
    preenchidos.
- **Regras:**
  - Habilitado só quando, ao mesmo tempo: Código e Resumo têm algum caractere que não seja
    espaço; Tipo OS Tipo, Descrição, Tecnologia, Detalhe e Classe de OS estão escolhidos; e a
    combinação de Tipo, Descrição, Tecnologia e Detalhe não é usada por outro Tipo OS. Sem tooltip
    quando desabilitado.
  - O que é salvo: Código e Resumo sem espaços nas pontas, e o identificador de cada uma das cinco
    referências.
  - O Tipo OS nasce sem Requer e sem insumos sugeridos ou conjuntos vinculados.

### Layout
A página é uma coluna com altura mínima do espaço disponível e fundo cinza-claro:

1. **Cabeçalho (`page-header`):** título à esquerda; "Cancelar" e "Salvar" à direita
   (`page-header__actions`).
2. **Conteúdo (`page-content`):** `app-so-type-form`.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Padrão | Página aberta | Formulário vazio, aviso de unicidade em `info`, "Salvar" desabilitado |
| Pronto para criar | Todos os campos preenchidos e combinação disponível | Aviso em `success`; "Salvar" habilitado |
| Combinação repetida | Os quatro campos da combinação iguais aos de outro Tipo OS | Aviso em `error`; "Salvar" desabilitado |
| Salvando | Depois de clicar em "Salvar", até a resposta | Carregamento no "Salvar"; "Cancelar" e "Salvar" desabilitados |
| Erro ao salvar | O envio falhou | Toast de erro `internal.error`; campos preenchidos mantidos |
| Erro ao carregar opções | A carga das opções das listas falhou | Toast de erro `iclass.generic.label.error-load-list`; a página fica como estava |

### Comportamentos
**Confirmação de descarte.** Dado que algum campo foi preenchido, quando o usuário clica em
"Cancelar" ou sai da página por outro caminho (menu, link ou voltar do navegador), então abre a
confirmação:

- título `portal.model.tree.label.attention`;
- texto `iclass.generic.label.discard-new-confirm`;
- botões "Sim, cancelar" (`portal.generic.label.yes-cancel`, `btn--md btn--danger`) e "Não,
  continuar editando" (`portal.generic.label.no-keep-editing`, `btn--md btn--secondary`), sem
  ícones, com o foco inicial em "Não, continuar editando".

"Sim, cancelar" deixa sair (pelo "Cancelar", vai para a lista). "Não, continuar editando", fechar
pelo X ou pela tecla Esc mantém o usuário na página. Depois de criar o Tipo OS, a saída não pede
confirmação. Recarregar ou fechar a aba do navegador não pede confirmação.

### CSS
| Classe | Definição |
| ------ | --------- |
| :host  | display: block;<br>min-height: 100%;<br>background: #FAFAFA; |
