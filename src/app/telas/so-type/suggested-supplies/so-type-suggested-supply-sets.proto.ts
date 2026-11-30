import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeSuggestedSupplySetsComponent } from './so-type-suggested-supply-sets.component';
import { emptySupplySetFilters } from './supply-set-filters';

export default ajustar(SoTypeSuggestedSupplySetsComponent, {
  estados: {
    'Vazio': {
      descricao: 'Tipo OS sem conjuntos: "Nenhum Conjunto de insumo sugerido vinculado".',
      inputs: { soTypeId: 1 },
    },
    'Com conjuntos': {
      descricao: 'Tipo OS com 2 conjuntos vinculados.',
      inputs: { soTypeId: 6 },
    },
    'Filtro por status': {
      descricao: 'Filtro Status = Inativo aplicado: só os conjuntos inativos aparecem.',
      inputs: { soTypeId: 7 },
      acao: (secao) => {
        secao.filtersOpen.set(true);
        secao.draftFilters.set({ ...emptySupplySetFilters(), statuses: ['inactive'] });
        secao.refresh();
      },
    },
    'Novo conjunto': {
      descricao: 'Adicionar > Novo Conjunto de Insumo sugerido.',
      inputs: { soTypeId: 6 },
      acao: (secao) => secao.open('new'),
    },
    'Vincular': {
      descricao: 'Adicionar > Vincular Conjunto: só os conjuntos que ainda não estão neste Tipo OS.',
      inputs: { soTypeId: 6 },
      acao: (secao) => secao.open('link'),
    },
    'Copiar de outro Tipo OS': {
      descricao: 'Adicionar > Copiar de outro Tipo OS.',
      inputs: { soTypeId: 6 },
      acao: (secao) => secao.open('copy'),
    },
  },
});
