import { ajustar } from '../../../prototipador/teste/ajustar';
import { SupplySetFilterComponent } from './supply-set-filter.component';
import { emptySupplySetFilters } from './supply-set-filters';

export default ajustar(SupplySetFilterComponent, {
  largura: 1000,
  estados: {
    'Painel vazio': {
      descricao: 'Código e Código do insumo com operador; Status com escolha múltipla.',
      inputs: () => ({ parte: 'painel', filtro: emptySupplySetFilters() }),
    },
    'Filtros selecionados': {
      descricao: 'Chips dos filtros preenchidos. Remover um chip ou Limpar Filtros só vale no Atualizar.',
      inputs: () => ({
        parte: 'chips',
        filtro: { code: { operador: 'starts-with', valor: 'kit' }, statuses: ['active'], supplyCode: { operador: 'contains', valor: 'ONU' } },
      }),
    },
  },
});
