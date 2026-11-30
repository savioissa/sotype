import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeFormComponent } from './so-type-form.component';

export default ajustar(SoTypeFormComponent, {
  estados: {
    'Cadastro vazio': {
      descricao: 'Novo Tipo OS: nenhum campo preenchido, aviso informativo.',
      inputs: {
        value: { code: '', summary: '', typeId: null, descriptionId: null, technologyId: null, detailId: null, classId: null },
        readonly: false,
        currentId: null,
      },
    },
    'Combinação já existe': {
      descricao: 'Tipo, Descrição, Tecnologia e Detalhe iguais aos de "ATENDIMENTO DE EMERGÊNCIA": o aviso mostra o erro.',
      inputs: {
        value: { code: 'NOVO', summary: 'Novo tipo', typeId: 2, descriptionId: 2, technologyId: 2, detailId: 2, classId: 2 },
        readonly: false,
        currentId: null,
      },
    },
    'Combinação disponível': {
      descricao: 'Os 4 campos formam uma combinação que nenhum Tipo OS usa: o aviso confirma.',
      inputs: {
        value: { code: 'NOVO', summary: 'Novo tipo', typeId: 5, descriptionId: 1, technologyId: 2, detailId: 3, classId: 2 },
        readonly: false,
        currentId: null,
      },
    },
    'Somente leitura': {
      descricao: 'Home fora da edição: campos desabilitados e sem aviso. Classe vazia mostra "Selecionar".',
      inputs: {
        value: { code: 'ALTERAÇÃO CTO/PORTA', summary: 'ALTERAÇÃO CTO/PORTA', typeId: 1, descriptionId: 1, technologyId: 1, detailId: 1, classId: null },
        readonly: true,
        currentId: 1,
      },
    },
  },
  limites: {
    'value.code': { min: 1, max: 60 },
    'value.summary': { min: 1, max: 100 },
  },
});
