import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeListComponent } from './so-type-list.component';
import { emptySoTypeFilters } from './so-type-filters';

export default ajustar(SoTypeListComponent, {
  estados: {
    'Padrão': {
      descricao: 'Lista ordenada por Resumo (crescente), 5 Tipos OS por página.',
    },
    'Filtro aberto': {
      descricao: 'Painel de filtro aberto pelo botão Filtro: nada muda na lista até clicar em Atualizar.',
      acao: (lista) => lista.filtersOpen.set(true),
    },
    'Ordenação aberta': {
      descricao: 'Painel de ordenação aberto pelo botão Ordenação.',
      acao: (lista) => lista.sortOpen.set(true),
    },
    'Filtros selecionados': {
      descricao: 'Filtro preenchido e ainda não aplicado: os chips aparecem, a lista continua igual.',
      acao: (lista) =>
        lista.draftFilters.set({
          ...emptySoTypeFilters(),
          code: { operador: 'contains', valor: 'insta' },
          technologyNames: ['FIBRA', 'WI-FI'],
        }),
    },
    'Nenhum resultado': {
      descricao: 'Filtro aplicado sem correspondência: "Nenhum resultado encontrado" e sem paginação.',
      acao: (lista) => {
        lista.draftFilters.set({ ...emptySoTypeFilters(), code: { operador: 'equals', valor: 'zzz' } });
        lista.refresh();
      },
    },
    'Carregando': {
      descricao: 'Depois de clicar em Atualizar: cards e paginador em skeleton, Atualizar desabilitado.',
      acao: (lista) => lista.loading.set(true),
    },
  },
});
