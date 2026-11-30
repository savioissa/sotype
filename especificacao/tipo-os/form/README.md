# form

Pasta do formulário do Tipo OS, `app-so-type-form`: Código, Resumo, os quatro campos da
combinação única e a Classe de OS, com o aviso de unicidade. O formulário é usado pelas duas
páginas que editam um Tipo OS: a criação (`../create/`) e a home, na aba Cadastro (`../home/`).

### Organização
O componente principal e o aviso ficam na raiz da pasta. O formulário não tem seções com dois ou
mais componentes, então não há subpastas.

```
form/
├── app-so-type-form.md                o formulário: campos, somente leitura e edição
└── app-so-type-uniqueness-notice.md   aviso de unicidade da combinação Tipo + Descrição + Tecnologia + Detalhe
```

### Como os componentes se encaixam
- `app-so-type-form` usa um `app-so-type-uniqueness-notice`, só em edição, e decide o estado dele
  a cada alteração dos campos da combinação.

As regras de cada componente estão no `.md` dele; o fluxo entre os componentes de cada página
está no `../README.md` › Páginas.
