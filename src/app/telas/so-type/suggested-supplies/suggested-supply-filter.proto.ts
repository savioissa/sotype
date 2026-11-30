import { ajustar } from '../../../prototipador/teste/ajustar';
import { SuggestedSupplyFilterComponent } from './suggested-supply-filter.component';
import { emptySuggestedSupplyFilters } from './suggested-supply-filters';

export default ajustar(SuggestedSupplyFilterComponent, {
  largura: 1100,
  estados: {
    'Painel vazio': {
      descricao: 'Os 6 campos de texto, cada um com operador (Contém é o padrão).',
      inputs: () => ({ parte: 'painel', filtro: emptySuggestedSupplyFilters() }),
    },
    'Filtros selecionados': {
      descricao: 'Chips com rótulo, símbolo do operador e valor. Remover um chip ou Limpar Filtros só vale no Atualizar.',
      inputs: () => ({
        parte: 'chips',
        filtro: {
          ...emptySuggestedSupplyFilters(),
          code: { operador: 'contains', valor: 'insumo' },
          materialDescription: { operador: 'starts-with', valor: 'switch' },
          equipmentTypeDescription: { operador: 'equals', valor: 'roteador' },
        },
      }),
    },
  },
});
