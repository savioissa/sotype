# Regras e contexto do projeto

Última atualização: 2026-11-30 15:30

## Geral

- As páginas de lista seguem o padrão de telas de lista do time, salvo regra própria registrada aqui.

## Tipo OS

Atributos, obrigatoriedade, limites e relacionamentos: ver `produto/entidades.md`.

### Glossário

- **Conjunto de insumos sugeridos**: grupo de insumos sugeridos já existentes, que existe por conta própria e pode ser vinculado a vários Tipos OS.
- **Insumo sugerido**: insumo recomendado, com quantidades de referência, que existe por conta própria e pode ser vinculado a vários Tipos OS.
- **Requer**: indica se o Tipo OS exige instalação, desinstalação ou ativo instalado no endereço.

### Regras gerais

- Não podem existir dois Tipos OS com a mesma combinação de tipo, descrição, tecnologia e detalhe.
- O Requer de um Tipo OS não é escolhido no cadastro; ele é definido em outro lugar do sistema.
- Sair do cadastro ou da edição de um Tipo OS com alterações não salvas pede confirmação.
- A confirmação de saída oferece "Sim, cancelar" e "Não, continuar editando".
- A confirmação de saída vale para o Cancelar, o breadcrumb e o voltar do navegador.
- Uma falha ao carregar ou ao enviar dados mostra um toast de erro.
- Depois de uma falha, a tela fica como estava, com os dados preenchidos.
- Enquanto Criar, Salvar, Vincular, Copiar ou Desvincular está enviando, o botão clicado mostra carregamento.
- Enquanto uma ação está enviando, os botões da mesma área ficam desabilitados até a resposta.
- Botões só de ícone não têm tooltip.
- Botões só de ícone não têm rótulo para leitor de tela.

### Página: lista

**Propósito:** Encontrar e consultar os Tipos OS cadastrados.
**Contexto:** Usada por quem administra os Tipos OS. Daqui o usuário abre a home de um Tipo OS ou começa o cadastro de um novo.

**Regras**

- A lista mostra 5 Tipos OS por página.
- Todo filtro de texto tem um operador, com Contém como padrão.
- Os filtros de Requer, Tipo OS Tipo, Descrição, Tecnologia, Detalhe, Classe de OS e Tipo de Classe OS aceitam várias opções.
- Cada filtro preenchido aparece como chip em "Filtros selecionados".
- O chip de um filtro com várias opções mostra os valores separados por vírgula.
- Cada ordenador definido aparece como chip em "Ordenadores aplicados".
- Preencher, remover ou limpar filtros não muda a lista até clicar em Atualizar.
- Mudar a ordenação não muda a lista até clicar em Atualizar.
- Clicar em Atualizar volta para a página 1.
- A lista ordena por um campo de cada vez.
- Escolher outro campo de ordenação substitui o anterior.
- Clicar no chip de ordenação inverte entre crescente e decrescente.

### Página: home

**Propósito:** Consultar e editar os dados de um Tipo OS.
**Contexto:** O usuário chega pela lista ou logo depois de cadastrar um Tipo OS.

**Regras**

- A home do Tipo OS tem só as abas Cadastro e Insumos sugeridos.
- A home mostra o breadcrumb no lugar do botão Voltar.
- O botão Editar libera os campos na própria aba Cadastro.
- Durante a edição, o botão Editar dá lugar aos botões Cancelar e Salvar.
- Ao salvar a edição, o card lateral passa a mostrar os dados atualizados.

### Página: home – aba Insumos sugeridos

**Propósito:** Ver e gerenciar os insumos sugeridos e os conjuntos de insumos sugeridos vinculados ao Tipo OS.
**Contexto:** Aba da home do Tipo OS. Em cada seção, o usuário cria um novo insumo sugerido ou conjunto, vincula um já existente ou copia os de outro Tipo OS.

**Regras**

- As seções de insumos sugeridos são recolhíveis e têm um menu Adicionar.
- As seções Insumos sugeridos e Conjunto de Insumos sugeridos são independentes entre si.
- Cada uma das seções Insumos sugeridos e Conjunto de Insumos sugeridos mostra 3 itens por página.
- A seção só exibe o paginador quando tem mais de 3 itens.
- Um insumo sugerido pode estar vinculado avulso ao Tipo OS e também dentro de um conjunto vinculado a esse Tipo OS.
- Cancelar o Novo Insumo sugerido com alterações não salvas pede confirmação.
- Na confirmação de descarte do Novo Insumo sugerido, o botão que aceita descartar é "Sim, sair".
- Desvincular um insumo sugerido ou um conjunto só remove o vínculo com o Tipo OS, sem apagar o registro.
- Desvincular um insumo sugerido ou um conjunto pede confirmação antes.
- A confirmação de desvincular usa a mesma mensagem genérica para insumo sugerido e conjunto, sem nomear o item desvinculado.
- Ao confirmar o desvínculo, aparece um toast de sucesso.
- O Salvar do Novo Insumo sugerido fica desabilitado enquanto houver campo inválido.
- O erro de quantidade aparece abaixo do campo inválido.
- Na escolha do insumo do Novo Insumo sugerido, a aba Material filtra por código, descrição, unidade de medida e categoria.
- Na escolha do insumo do Novo Insumo sugerido, a aba Equipamento filtra por código, descrição e descrição do tipo de equipamento.
- Na escolha do insumo do Novo Insumo sugerido, a aba Tipo de Equipamento filtra por descrição.
- Os filtros de texto da escolha do insumo têm um operador.
- Cada filtro preenchido da escolha do insumo aparece como chip em "Filtros selecionados".
- O filtro da escolha do insumo só muda a lista ao clicar em Atualizar.
- No Novo Conjunto de Insumo sugerido, o status já vem preenchido com Ativo.
- No Novo Conjunto de Insumo sugerido, os insumos sugeridos entram no conjunto marcados numa lista paginada de todos os insumos sugeridos.
- Cada conjunto vinculado aparece como um card com código, descrição, status e quantidade de insumos.
- No card do conjunto, o status ativo e o inativo aparecem com cores diferentes.
- Um conjunto inativo pode ser vinculado ou copiado para um Tipo OS normalmente.
- Clicar na seta do card do conjunto abre a tabela com os insumos sugeridos do conjunto.
- O card do conjunto vinculado tem as ações Desvincular e abrir.
- O botão abrir do card do insumo sugerido, do card do conjunto e do card de insumo na escolha do insumo abre o registro numa nova aba do navegador.
- O ícone ao lado do código nas tabelas de insumos sugeridos e de conjuntos abre o registro numa nova aba do navegador.
- Vincular lista só os insumos sugeridos ou conjuntos já existentes que ainda não estão vinculados ao Tipo OS.
- O botão Vincular mostra quantos itens estão marcados.
- Nas listas de seleção de Vincular, Copiar de outro Tipo OS e Novo Conjunto de Insumo sugerido, marcar um card só marca a caixa de seleção, sem mudar a borda nem o fundo do card.
- Em Copiar de outro Tipo OS, ao marcar um Tipo OS, todos os insumos sugeridos ou conjuntos dele vêm marcados.
- O botão Copiar mostra quantos itens estão marcados.
- Depois de vincular ou copiar insumos sugeridos, aparece o toast "Insumo(s) sugerido(s) vinculados com sucesso".
- Depois de vincular ou copiar conjuntos, aparece o toast "Conjunto(s) de insumos sugeridos vinculados com sucesso".
- Em Copiar de outro Tipo OS, um item já vinculado aparece desmarcado, desabilitado e com a etiqueta "Já vinculado".
- Em Copiar de outro Tipo OS, a tabela de um Tipo OS marcado mostra 5 itens por página.
- Em Copiar de outro Tipo OS, a tabela de um Tipo OS marcado só exibe o paginador quando tem mais de 5 itens.
- Em Copiar de outro Tipo OS, o card do Tipo OS marcado mostra quantos itens da tabela estão selecionados e o total disponível.
- Os itens já vinculados não entram no contador de selecionados do card do Tipo OS.
- Em Copiar de outro Tipo OS, a caixa do cabeçalho da tabela marca ou desmarca todos os itens disponíveis do Tipo OS, em todas as páginas.
- O filtro de insumos sugeridos funciona na seção Insumos sugeridos, no painel Vincular e na lista do Novo Conjunto de Insumo sugerido.
- Os insumos sugeridos podem ser filtrados por código do insumo, código do material, descrição do material, código do equipamento, descrição do equipamento e descrição do tipo de equipamento.
- Cada filtro de insumo sugerido tem um operador.
- Os filtros de insumo sugerido preenchidos se combinam com E.
- Cada filtro de insumo sugerido preenchido aparece como chip em "Filtros selecionados".
- O filtro de insumos sugeridos só muda a lista ao clicar em Atualizar.
- O filtro de conjuntos funciona na seção Conjunto de Insumos sugeridos e no painel Vincular conjunto.
- Os conjuntos podem ser filtrados por código, status e código do insumo.
- Os filtros de código e de código do insumo do conjunto têm um operador.
- Os filtros de conjunto preenchidos se combinam com E.
- Cada filtro de conjunto preenchido aparece como chip em "Filtros selecionados".
- O filtro de conjuntos só muda a lista ao clicar em Atualizar.
- Em Copiar de outro Tipo OS, cada Tipo OS aparece só com código e resumo.
- Em Copiar de outro Tipo OS, os Tipos OS podem ser filtrados por código e resumo.
- Cada filtro de Tipo OS em Copiar de outro Tipo OS tem um operador.
- Os filtros de Tipo OS em Copiar de outro Tipo OS preenchidos se combinam com E.
- Cada filtro de Tipo OS em Copiar de outro Tipo OS preenchido aparece como chip em "Filtros selecionados".
- O filtro de Tipos OS em Copiar de outro Tipo OS só muda a lista ao clicar em Atualizar.

### Página: cadastro

**Propósito:** Criar um novo Tipo OS.
**Contexto:** Página própria, aberta a partir da lista. Ao cancelar o usuário volta para a lista; ao salvar vai para a home do Tipo OS criado.

**Regras**

- Cancelar o cadastro volta para a lista.
- Depois de salvar um novo Tipo OS, o usuário vai para a home do registro criado.
- O aviso do cadastro mostra o erro quando a combinação de tipo, descrição, tecnologia e detalhe já existe.
- O aviso do cadastro mostra uma confirmação quando a combinação de tipo, descrição, tecnologia e detalhe está disponível.

## Pendências

— (nenhuma)
