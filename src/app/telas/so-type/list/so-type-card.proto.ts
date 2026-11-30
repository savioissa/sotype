import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeCardComponent } from './so-type-card.component';

export default ajustar(SoTypeCardComponent, {
  estados: {
    'Sem classe e sem Requer': {
      descricao: 'Registro antigo: Classe de OS, Tipo de Classe OS e Requer vazios aparecem como "--".',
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
      descricao: 'Todos os campos preenchidos, com Tipo de Classe OS vindo da Classe e Requer definido fora do cadastro.',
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
    'Textos longos': {
      descricao: 'Textos maiores que a coluna são cortados com reticências.',
      inputs: {
        soType: {
          id: 7,
          code: 'MANUTENÇÃO PREVENTIVA FIBRA COM VERIFICAÇÃO DE POTÊNCIA',
          summary: 'Manutenção preventiva da rede de fibra com verificação de potência óptica e limpeza de conectores',
          typeName: 'MANUTENÇÃO PREVENTIVA DE REDE EXTERNA',
          descriptionName: 'Descrição detalhada da manutenção preventiva de fibra',
          technologyName: 'FIBRA ÓPTICA GPON',
          detailName: 'Limpeza de conectores e medição de potência',
          className: 'Manutenção preventiva',
          classType: 'preventive',
          requires: 'installed-asset',
        },
      },
    },
  },
  limites: {
    'soType.code': { min: 1, max: 60 },
    'soType.summary': { min: 1, max: 100 },
  },
});
