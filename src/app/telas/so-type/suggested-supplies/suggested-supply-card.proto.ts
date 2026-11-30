import { ajustar } from '../../../prototipador/teste/ajustar';
import { SuggestedSupplyCardComponent } from './suggested-supply-card.component';

const material = {
  id: 1,
  code: 'Insumo CD',
  supply: { kind: 'material', id: 1, code: '1466', description: 'Switch de rede (8 portas)', unit: 'UND', category: null, equipmentTypeName: null },
  lowerQuantity: 30,
  upperQuantity: 50,
  suggestedQuantity: 40,
};

export default ajustar(SuggestedSupplyCardComponent, {
  estados: {
    'Material vinculado': {
      descricao: 'Insumo sugerido de material, com unidade nas quantidades e as ações desvincular e abrir.',
      inputs: { suggestedSupply: material, selectable: false, selected: false },
    },
    'Equipamento vinculado': {
      descricao: 'Equipamento não tem unidade: as quantidades aparecem só com o número.',
      inputs: {
        suggestedSupply: {
          id: 5,
          code: 'Insumo ONU',
          supply: { kind: 'equipment', id: 2, code: 'EQ-1002', description: 'ONU GPON 1 porta', unit: null, category: null, equipmentTypeName: 'ONU' },
          lowerQuantity: 1,
          upperQuantity: 2,
          suggestedQuantity: 1,
        },
        selectable: false,
        selected: false,
      },
    },
    'Tipo de equipamento vinculado': {
      descricao: 'Tipo de equipamento só tem descrição.',
      inputs: {
        suggestedSupply: {
          id: 6,
          code: 'Insumo Roteador',
          supply: { kind: 'equipment-type', id: 1, code: null, description: 'Roteador', unit: null, category: null, equipmentTypeName: null },
          lowerQuantity: 1,
          upperQuantity: 1,
          suggestedQuantity: 1,
        },
        selectable: false,
        selected: false,
      },
    },
    'Selecionável': {
      descricao: 'No painel Vincular: caixa de seleção à esquerda, sem desvincular.',
      inputs: { suggestedSupply: material, selectable: true, selected: false },
    },
    'Selecionado': {
      descricao: 'No painel Vincular, marcado.',
      inputs: { suggestedSupply: material, selectable: true, selected: true },
    },
  },
});
