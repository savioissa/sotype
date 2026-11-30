import { ajustar } from '../../../prototipador/teste/ajustar';
import { SuggestedSupplySetCardComponent } from './suggested-supply-set-card.component';

const kitRoteador = {
  id: 2,
  code: 'Kit Roteador',
  status: 'active',
  suggestedSupplies: [
    {
      id: 5,
      code: 'Insumo ONU',
      supply: { kind: 'equipment', id: 2, code: 'EQ-1002', description: 'ONU GPON 1 porta', unit: null, category: null, equipmentTypeName: 'ONU' },
      lowerQuantity: 1,
      upperQuantity: 2,
      suggestedQuantity: 1,
    },
    {
      id: 1,
      code: 'Insumo CD',
      supply: { kind: 'material', id: 1, code: '1466', description: 'Switch de rede (8 portas)', unit: 'UND', category: null, equipmentTypeName: null },
      lowerQuantity: 30,
      upperQuantity: 50,
      suggestedQuantity: 40,
    },
  ],
};

export default ajustar(SuggestedSupplySetCardComponent, {
  estados: {
    'Vinculado, recolhido': {
      descricao: 'Código e quantidade de insumos, com desvincular e abrir.',
      inputs: { supplySet: kitRoteador, selectable: false, selected: false, expanded: false },
    },
    'Vinculado, aberto': {
      descricao: 'A seta abre a tabela dos insumos sugeridos do conjunto.',
      inputs: { supplySet: kitRoteador, selectable: false, selected: false, expanded: true },
    },
    'Inativo': {
      descricao: 'Conjunto inativo: o status só informa, o conjunto continua vinculado normalmente.',
      inputs: { supplySet: { ...kitRoteador, status: 'inactive' }, selectable: false, selected: false, expanded: false },
    },
    'Selecionável': {
      descricao: 'No painel Vincular: caixa de seleção à esquerda, sem desvincular.',
      inputs: { supplySet: kitRoteador, selectable: true, selected: true, expanded: false },
    },
  },
  limites: {
    'supplySet.code': { min: 1, max: 60 },
    'supplySet.suggestedSupplies': { min: 1 },
  },
});
