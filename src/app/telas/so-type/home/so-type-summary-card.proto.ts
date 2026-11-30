import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeSummaryCardComponent } from './so-type-summary-card.component';

export default ajustar(SoTypeSummaryCardComponent, {
  largura: 240,
  estados: {
    'Sem classe': {
      descricao: 'Registro antigo sem Classe de OS ("--"). Textos longos quebram linha.',
      inputs: {
        soType: {
          id: 1,
          code: 'ALTERAÇÃO CTO/PORTA',
          summary: 'ALTERAÇÃO CTO/PORTA',
          typeName: 'Instalação de cabos de rua 3.0',
          descriptionName: 'Descrição da instalação de cabos 2.0',
          technologyName: 'IA teste',
          detailName: 'Detalhe da instalação de cabos 2.0',
          className: null,
          classType: null,
          requires: null,
        },
      },
    },
    'Completo': {
      descricao: 'Todos os campos preenchidos.',
      inputs: {
        soType: {
          id: 6,
          code: 'INSTALAÇÃO FIBRA',
          summary: 'Instalação de fibra óptica residencial',
          typeName: 'INSTALAÇÃO',
          descriptionName: 'PADRÃO',
          technologyName: 'FIBRA',
          detailName: 'PADRÃO',
          className: 'Instalação residencial',
          classType: 'installation',
          requires: 'installation',
        },
      },
    },
  },
  limites: {
    'soType.code': { min: 1, max: 60 },
    'soType.summary': { min: 1, max: 100 },
  },
});
