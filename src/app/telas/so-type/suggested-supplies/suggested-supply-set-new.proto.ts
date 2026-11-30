import { ajustar } from '../../../prototipador/teste/ajustar';
import { SuggestedSupplySetNewComponent } from './suggested-supply-set-new.component';

const supplies = [
  { id: 1, code: 'Insumo CD', supply: { kind: 'material', id: 1, code: '1466', description: 'Switch de rede (8 portas)', unit: 'UND', category: null, equipmentTypeName: null }, lowerQuantity: 30, upperQuantity: 50, suggestedQuantity: 40 },
  { id: 5, code: 'Insumo ONU', supply: { kind: 'equipment', id: 2, code: 'EQ-1002', description: 'ONU GPON 1 porta', unit: null, category: null, equipmentTypeName: 'ONU' }, lowerQuantity: 1, upperQuantity: 2, suggestedQuantity: 1 },
  { id: 6, code: 'Insumo Roteador', supply: { kind: 'equipment-type', id: 1, code: null, description: 'Roteador', unit: null, category: null, equipmentTypeName: null }, lowerQuantity: 1, upperQuantity: 1, suggestedQuantity: 1 },
  { id: 4, code: 'Insumo FO', supply: { kind: 'material', id: 4, code: '1712', description: 'Cabo drop de fibra óptica 1FO', unit: 'M', category: 'Cabos' }, lowerQuantity: 50, upperQuantity: 200, suggestedQuantity: 100 },
];

export default ajustar(SuggestedSupplySetNewComponent, {
  estados: {
    'Vazio': {
      descricao: 'Nada preenchido: Salvar desabilitado.',
      inputs: { suggestedSupplies: supplies },
    },
    'Pronto para salvar': {
      descricao: 'Código preenchido e 2 insumos marcados: Salvar habilitado.',
      inputs: { suggestedSupplies: supplies },
      acao: (painel) => {
        painel.code.set('Kit Novo');
        painel.toggle(1, true);
        painel.toggle(5, true);
      },
    },
    'Sem insumos sugeridos': {
      descricao: 'Nenhum insumo sugerido cadastrado para escolher.',
      inputs: { suggestedSupplies: [] },
    },
  },
});
