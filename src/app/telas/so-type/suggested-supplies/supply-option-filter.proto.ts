import { ajustar } from '../../../prototipador/teste/ajustar';
import { SupplyOptionFilterComponent } from './supply-option-filter.component';

const material = [
  { field: 'code', label: 'portal.generic.label.code' },
  { field: 'description', label: 'iclass.generic.label.description' },
  { field: 'unit', label: 'portal.generic.label.unit' },
  { field: 'category', label: 'portal.generic.label.category' },
];
const equipment = [
  { field: 'code', label: 'portal.generic.label.code' },
  { field: 'description', label: 'iclass.generic.label.description' },
  { field: 'equipmentTypeName', label: 'iclass.generic.label.model-type-description' },
];
const equipmentType = [{ field: 'description', label: 'iclass.generic.label.description' }];

export default ajustar(SupplyOptionFilterComponent, {
  largura: 1000,
  estados: {
    'Material': {
      descricao: 'Aba Material: Código, Descrição, Unidade de medida e Categoria, em 4 colunas.',
      inputs: () => ({ parte: 'painel', fields: material, filtro: {} }),
    },
    'Equipamento': {
      descricao: 'Aba Equipamento: Código, Descrição e Descrição do tipo de equipamento, em 3 colunas.',
      inputs: () => ({ parte: 'painel', fields: equipment, filtro: {} }),
    },
    'Tipo de Equipamento': {
      descricao: 'Aba Tipo de Equipamento: só Descrição.',
      inputs: () => ({ parte: 'painel', fields: equipmentType, filtro: {} }),
    },
    'Filtros selecionados': {
      descricao: 'Chips da aba Material. Remover um chip ou Limpar Filtros só vale no Atualizar.',
      inputs: () => ({
        parte: 'chips',
        fields: material,
        filtro: { description: { operador: 'contains', valor: 'cabo' }, unit: { operador: 'equals', valor: 'M' } },
      }),
    },
  },
});
