import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeFilterComponent } from './so-type-filter.component';
import { emptySoTypeFilters } from './so-type-filters';

export default ajustar(SoTypeFilterComponent, {
  largura: 1200,
  estados: {
    'Painel vazio': {
      descricao: 'Painel aberto, nenhum filtro preenchido.',
      inputs: () => ({ parte: 'painel', filtro: emptySoTypeFilters() }),
    },
    'Painel preenchido': {
      descricao: 'Texto com operador e escolhas múltiplas preenchidos.',
      inputs: () => ({
        parte: 'painel',
        filtro: { ...emptySoTypeFilters(), code: { operador: 'starts-with', valor: 'DES' }, requires: ['installation', 'uninstallation'] },
      }),
    },
    'Filtros selecionados': {
      descricao: 'Linha de chips: texto mostra rótulo, símbolo do operador e valor; escolha múltipla mostra os valores separados por vírgula.',
      inputs: () => ({
        parte: 'chips',
        filtro: {
          ...emptySoTypeFilters(),
          code: { operador: 'contains', valor: 'fibra' },
          summary: { operador: 'equals', valor: 'cate' },
          technologyNames: ['FIBRA', 'WI-FI'],
          classTypes: ['corrective'],
        },
      }),
    },
  },
});
