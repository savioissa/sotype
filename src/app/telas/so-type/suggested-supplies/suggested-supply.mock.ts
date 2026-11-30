import { Equipment, EquipmentType, Material, SuggestedSupply } from './suggested-supply.model';

export const materials: Material[] = [
  { id: 1, code: '1466', description: 'Switch de rede (8 portas)', unit: 'UND', category: null },
  { id: 2, code: '1520', description: 'Cabo UTP Cat6', unit: 'M', category: 'Cabos' },
  { id: 3, code: '1601', description: 'Conector RJ45', unit: 'UND', category: 'Conectores' },
  { id: 4, code: '1712', description: 'Cabo drop de fibra óptica 1FO', unit: 'M', category: 'Cabos' },
  { id: 5, code: '1805', description: 'Abraçadeira de nylon 200mm', unit: 'PCT', category: null },
  { id: 6, code: '1910', description: 'Caixa de emenda óptica', unit: 'UND', category: 'Rede' },
  { id: 7, code: '2033', description: 'Fita isolante 19mm', unit: 'RL', category: null },
];

export const equipmentTypes: EquipmentType[] = [
  { id: 1, description: 'Roteador' },
  { id: 2, description: 'ONU' },
  { id: 3, description: 'Switch' },
  { id: 4, description: 'Painel elétrico' },
];

export const equipments: Equipment[] = [
  { id: 1, code: 'EQ-1001', description: 'Roteador Wi-Fi 6 AX1800', equipmentTypeId: 1 },
  { id: 2, code: 'EQ-1002', description: 'ONU GPON 1 porta', equipmentTypeId: 2 },
  { id: 3, code: 'EQ-1003', description: 'Switch gerenciável 24 portas', equipmentTypeId: 3 },
  { id: 4, code: 'EQ-1004', description: 'Quadro de distribuição 12 disjuntores', equipmentTypeId: 4 },
  { id: 5, code: 'EQ-1005', description: 'Roteador Wi-Fi 5 AC1200', equipmentTypeId: 1 },
];

/**
 * Os vínculos com Tipos OS ficam em `SoType.suggestedSupplyIds`.
 * O Tipo OS 2 (ATENDIMENTO DE EMERGÊNCIA) tem os 15, para o painel "Copiar de outro Tipo OS".
 */
export const suggestedSupplies: SuggestedSupply[] = [
  { id: 1, code: 'Insumo CD', materialId: 1, equipmentId: null, equipmentTypeId: null, lowerQuantity: 30, upperQuantity: 50, suggestedQuantity: 40 },
  { id: 2, code: 'Insumo NGD', materialId: 2, equipmentId: null, equipmentTypeId: null, lowerQuantity: 10, upperQuantity: 100, suggestedQuantity: 50 },
  { id: 3, code: 'AMP_2.0_2.0_2.0', materialId: 3, equipmentId: null, equipmentTypeId: null, lowerQuantity: 20, upperQuantity: 60, suggestedQuantity: 40 },
  { id: 4, code: 'Insumo FO', materialId: 4, equipmentId: null, equipmentTypeId: null, lowerQuantity: 50, upperQuantity: 200, suggestedQuantity: 100 },
  { id: 5, code: 'Insumo ONU', materialId: null, equipmentId: 2, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 2, suggestedQuantity: 1 },
  { id: 6, code: 'Insumo Roteador', materialId: null, equipmentId: null, equipmentTypeId: 1, lowerQuantity: 1, upperQuantity: 1, suggestedQuantity: 1 },
  { id: 7, code: 'Insumo Painel', materialId: null, equipmentId: 4, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 1, suggestedQuantity: 1 },
  { id: 8, code: 'Insumo Abraçadeira', materialId: 5, equipmentId: null, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 5, suggestedQuantity: 2 },
  { id: 9, code: 'Insumo Emenda', materialId: 6, equipmentId: null, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 3, suggestedQuantity: 2 },
  { id: 10, code: 'Insumo Fita', materialId: 7, equipmentId: null, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 4, suggestedQuantity: 2 },
  { id: 11, code: 'Insumo RJ45 Extra', materialId: 3, equipmentId: null, equipmentTypeId: null, lowerQuantity: 10, upperQuantity: 50, suggestedQuantity: 20 },
  { id: 12, code: 'Insumo Cabo UTP', materialId: 2, equipmentId: null, equipmentTypeId: null, lowerQuantity: 20, upperQuantity: 80, suggestedQuantity: 50 },
  { id: 13, code: 'Insumo Switch Gerenciável', materialId: null, equipmentId: 3, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 1, suggestedQuantity: 1 },
  { id: 14, code: 'Insumo Roteador AC', materialId: null, equipmentId: 5, equipmentTypeId: null, lowerQuantity: 1, upperQuantity: 2, suggestedQuantity: 1 },
  { id: 15, code: 'Insumo Tipo ONU', materialId: null, equipmentId: null, equipmentTypeId: 2, lowerQuantity: 1, upperQuantity: 3, suggestedQuantity: 2 },
];
