import {
  SoClass,
  SoTypeDescription,
  SoTypeDetail,
  SoTypeTechnology,
  SoTypeType,
} from './so-type.model';

export const soTypeTypes: SoTypeType[] = [
  { id: 1, name: 'Instalação de cabos de rua 3.0' },
  { id: 2, name: 'ATENDIMENTO DE EMERGÊNCIA' },
  { id: 3, name: 'INSTALAÇÃO' },
  { id: 4, name: 'DESINSTALAÇÃO' },
  { id: 5, name: 'MANUTENÇÃO' },
];

export const soTypeDescriptions: SoTypeDescription[] = [
  { id: 1, name: 'Descrição da instalação de cabos 2.0' },
  { id: 2, name: 'PADRÃO' },
  { id: 3, name: 'Instalação de equipamentos' },
  { id: 4, name: 'ALTERAÇÃO CTO/PORTA' },
  { id: 5, name: 'Preventiva' },
];

export const soTypeTechnologies: SoTypeTechnology[] = [
  { id: 1, name: 'IA teste' },
  { id: 2, name: 'WI-FI' },
  { id: 3, name: 'INSTALAÇÃO' },
  { id: 4, name: 'PADRÃO' },
  { id: 5, name: 'DESINSTALAÇÃO' },
  { id: 6, name: 'FIBRA' },
];

export const soTypeDetails: SoTypeDetail[] = [
  { id: 1, name: 'Detalhe da instalação de cabos 2.0' },
  { id: 2, name: 'PADRÃO' },
  { id: 3, name: 'INSTALAÇÃO' },
  { id: 4, name: 'Instalação de equipamentos' },
  { id: 5, name: 'Retirada de equipamentos' },
];

export const soClasses: SoClass[] = [
  { id: 1, name: 'Instalação residencial', classType: 'installation' },
  { id: 2, name: 'Manutenção corretiva', classType: 'corrective' },
  { id: 3, name: 'Manutenção preventiva', classType: 'preventive' },
  { id: 4, name: 'Retirada de equipamentos', classType: 'corrective' },
];
