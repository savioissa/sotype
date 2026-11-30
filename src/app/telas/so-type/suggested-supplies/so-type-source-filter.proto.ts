import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeSourceFilterComponent } from './so-type-source-filter.component';
import { emptySoTypeSourceFilters } from './so-type-source-filters';

export default ajustar(SoTypeSourceFilterComponent, {
  largura: 900,
  estados: {
    'Painel vazio': {
      descricao: 'Código e Resumo, cada um com operador (Contém é o padrão).',
      inputs: () => ({ parte: 'painel', filtro: emptySoTypeSourceFilters() }),
    },
    'Filtros selecionados': {
      descricao: 'Chips dos filtros preenchidos. Remover um chip ou Limpar Filtros só vale no Atualizar.',
      inputs: () => ({ parte: 'chips', filtro: { code: { operador: 'starts-with', valor: 'INST' }, summary: { operador: 'contains', valor: 'fibra' } } }),
    },
  },
});
