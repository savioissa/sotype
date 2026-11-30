import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeUniquenessNoticeComponent } from './so-type-uniqueness-notice.component';

export default ajustar(SoTypeUniquenessNoticeComponent, {
  estados: {
    'Informativo': {
      descricao: 'Algum dos 4 campos da combinação ainda está vazio.',
      inputs: { state: 'info' },
    },
    'Combinação já existe': {
      descricao: 'Já existe um Tipo OS com o mesmo Tipo, Descrição, Tecnologia e Detalhe: não é possível salvar.',
      inputs: { state: 'error' },
    },
    'Combinação disponível': {
      descricao: 'Os 4 campos estão preenchidos e nenhum Tipo OS usa essa combinação.',
      inputs: { state: 'success' },
    },
  },
});
