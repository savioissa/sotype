# app-so-type-home

### Aplicação
Contêiner da página de um Tipo OS (rota `/so-types/:id`). Tem o breadcrumb no lugar do botão
voltar, o card lateral de resumo e as abas Cadastro e Insumos sugeridos. Na aba Cadastro, é dono
dos modos leitura e edição, dos botões "Editar", "Cancelar" e "Salvar", da confirmação de
descarte e do estado Não encontrado. A aba Insumos sugeridos é a página descrita em
`../README.md` › Páginas › Insumos sugeridos.

### Componentização
| Componente                       | Tipo    | Onde é usado |
| -------------------------------- | ------- | ------------ |
| `app-so-type-summary-card`       | Interno | Card lateral, à esquerda das abas (`app-so-type-summary-card.md`) |
| `app-so-type-form`               | Interno | Aba Cadastro, em somente leitura ou em edição (`../form/app-so-type-form.md`) |
| `app-so-type-suggested-supplies` | Interno | Aba Insumos sugeridos (`../suggested-supplies/app-so-type-suggested-supplies.md`) |
| `p-tabView` / `p-tabPanel`       | Externo | Abas Cadastro e Insumos sugeridos |
| `p-button`                       | Externo | Botões "Editar", "Cancelar", "Salvar" e "Voltar para a lista" |
| `p-confirmDialog`                | Externo | Confirmação de descarte da edição, com 420px de largura, centralizada sobre a página |
| `p-toast`                        | Externo | Mensagens de sucesso e de erro ao salvar. O `p-toast` fica na raiz da aplicação, no canto superior direito |

### Elementos

#### Breadcrumb
- **Tag:** primeiro item `iclass.generic.label.home-page`; item atual `sotype`, seguido de ": " e
  do identificador do Tipo OS (ex.: "Tipo de OS: 12")
- **Ícone:** `pi pi-angle-right` entre os itens
- **CSS:** `.so-type-home__breadcrumb`; item atual `.so-type-home__breadcrumb-current`; texto
  azul no item atual e cinza no link
- **Comportamento:** ao clicar em "Página inicial", vai para a lista (`/so-types`; ver
  `../README.md` › Páginas › Lista). Em edição com alterações, pede antes a confirmação de
  descarte (ver Comportamentos).
- **Regras:** o identificador vem da rota.

#### Abas
- **Tag:** `portal.generic.label.register` (Cadastro); `iclass.generic.label.suggested-supplies` (Insumos sugeridos)
- **Componente:** `p-tabView`, com uma `p-tabPanel` por aba
- **CSS:** `req-tabs`
- **Comportamento:** ao trocar de aba, a URL passa a ter `?tab=suggested-supplies` (Insumos
  sugeridos) ou fica sem o parâmetro (Cadastro), substituindo a entrada atual do histórico do
  navegador.
- **Regras:** só essas duas abas, nessa ordem. A aba aberta vem do parâmetro `tab` da URL; sem o
  parâmetro, ou com um valor desconhecido, abre Cadastro. Trocar de aba durante a edição não
  pede confirmação e mantém a edição em andamento.

#### Botão "Editar"
- **Tag:** `portal.generic.button.edit`
- **Componente:** `p-button`
- **Ícone:** `pi pi-pencil`
- **CSS:** `btn--md btn--primary header-btn`
- **Comportamento:** ao clicar, coloca o formulário em edição com os valores salvos, e o botão dá
  lugar a "Cancelar" e "Salvar".
- **Regras:** só aparece fora da edição, no topo da aba Cadastro, à direita.

#### Botão "Cancelar"
- **Tag:** `portal.generic.button.cancel`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Comportamento:** ao clicar, sem alterações, sai da edição direto; com alterações, pede a
  confirmação de descarte e, se o usuário confirmar, descarta as alterações e volta à leitura com
  os valores salvos.
- **Regras:** só aparece em edição.

#### Botão "Salvar"
- **Tag:** `portal.generic.button.save`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--primary`
- **Comportamento:**
  - Ao clicar, envia as alterações. Durante o envio, o botão mostra carregamento e "Cancelar" e
    "Salvar" ficam desabilitados.
  - No sucesso, mostra o toast de sucesso `iclass.generic.label.so-type-updated` (sem texto, por 4
    segundos), volta à leitura e o card lateral passa a mostrar os dados atualizados.
  - Na falha, mostra o toast de erro `internal.error` e continua em edição, com as alterações.
- **Regras:**
  - Segue as mesmas regras de habilitação e o mesmo conteúdo salvo do botão "Salvar" da criação
    (ver `../create/app-so-type-new.md` › Botão "Salvar"), com uma diferença: o próprio Tipo OS não
    conta como combinação repetida.
  - O Requer e os vínculos de insumos sugeridos e conjuntos não mudam ao salvar.
  - O que conta como alteração (usado pela confirmação de descarte): algum dos sete campos
    diferente do valor salvo.
  - Fica habilitado mesmo sem alteração.

#### Mensagem de não encontrado
- **Tag:** `iclass.generic.label.so-type-not-found`
- **Ícone:** `pi pi-search`
- **CSS:** `req-empty h-full` (PrimeFlex)

#### Botão "Voltar para a lista"
- **Tag:** `iclass.generic.label.back-to-list`
- **Componente:** `p-button`
- **CSS:** `btn--md btn--secondary`
- **Comportamento:** ao clicar, vai para a lista (`/so-types`).
- **Regras:** só aparece no estado Não encontrado, abaixo da mensagem.

### Layout
A página é uma coluna com altura mínima do espaço disponível e fundo cinza-claro
(`flex flex-column gap-2 p-3 h-full` (PrimeFlex)):

1. **Breadcrumb**, no topo, em linha (`flex align-items-center gap-2` (PrimeFlex)).
2. **Corpo** (`flex align-items-stretch gap-3 flex-1` (PrimeFlex)), em duas colunas da mesma altura:
   - à esquerda, o card lateral, com 18rem de largura fixa (`w-18rem flex-shrink-0` (PrimeFlex));
   - à direita, as abas, ocupando o resto (`flex-1 min-w-0` (PrimeFlex)). Na aba Cadastro, a
     linha de botões fica no topo, alinhada à direita (`flex justify-content-end gap-2`
     (PrimeFlex)), e o formulário abaixo (`flex flex-column gap-3` (PrimeFlex)).

No estado Não encontrado, a página mostra só a mensagem e o botão, centralizados.

### Estados
| Estado | Quando | O que deve ser exibido |
| ------ | ------ | ---------------------- |
| Leitura | Tipo OS encontrado, fora da edição | Card lateral, abas, "Editar" e o formulário no estado Somente leitura de `app-so-type-form` |
| Edição | Depois do "Editar" | "Cancelar" e "Salvar" no lugar de "Editar"; formulário no estado Edição de `app-so-type-form`, com o aviso de unicidade |
| Salvando | Depois de clicar em "Salvar", até a resposta | Carregamento no "Salvar"; "Cancelar" e "Salvar" desabilitados |
| Erro de validação | Campo obrigatório vazio ou combinação já usada por outro Tipo OS | "Salvar" desabilitado; com combinação repetida, aviso de unicidade em `error` |
| Erro ao salvar | O envio falhou | Toast de erro `internal.error`; continua em edição, com as alterações |
| Erro ao carregar opções | A carga das opções das listas falhou | Toast de erro `iclass.generic.label.error-load-list`; a página fica como estava |
| Não encontrado | Não existe Tipo OS com o identificador da rota | Ícone `pi pi-search`, `iclass.generic.label.so-type-not-found` e o botão "Voltar para a lista"; sem breadcrumb, card e abas |

### Comportamentos
**Confirmação de descarte.** Dado que o formulário está em edição com alterações, quando o
usuário clica em "Cancelar" ou sai da página (breadcrumb, menu ou voltar do navegador), então
abre a mesma confirmação da criação (ver `../create/app-so-type-new.md` › Comportamentos), com o
texto `iclass.generic.label.discard-changes-confirm`. "Sim, cancelar" descarta as alterações (e, na
saída, deixa sair); "Não, continuar editando", o X ou a tecla Esc mantém a edição. Em edição sem
alterações, ou fora da edição, nada é perguntado. Recarregar ou fechar a aba do navegador não
pede confirmação.

### CSS
| Classe                             | Definição |
| ---------------------------------- | --------- |
| :host                              | display: block;<br>min-height: 100%;<br>background: #FAFAFA; |
| .so-type-home__breadcrumb          | font-family: 'Geist', sans-serif;<br>font-size: 13px; |
| .so-type-home__breadcrumb a        | color: #6B7280;<br>text-decoration: none; |
| .so-type-home__breadcrumb a:hover  | text-decoration: underline; |
| .so-type-home__breadcrumb .pi      | font-size: 11px;<br>color: #6B7280; |
| .so-type-home__breadcrumb-current  | color: #3B82F6; |
