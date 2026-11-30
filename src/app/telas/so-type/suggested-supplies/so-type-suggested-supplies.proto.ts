import { ajustar } from '../../../prototipador/teste/ajustar';
import { SoTypeSuggestedSuppliesComponent } from './so-type-suggested-supplies.component';
import { emptySuggestedSupplyFilters } from './suggested-supply-filters';

export default ajustar(SoTypeSuggestedSuppliesComponent, {
  estados: {
    'Vazio': {
      descricao: 'Tipo OS sem insumos sugeridos: "Nenhum insumo sugerido vinculado".',
      inputs: { soTypeId: 1 },
    },
    'Com insumos': {
      descricao: 'Tipo OS com 15 insumos sugeridos vinculados: 5 páginas de 3.',
      inputs: { soTypeId: 2 },
    },
    'Novo insumo sugerido': {
      descricao: 'Adicionar > Novo Insumo sugerido: o painel abre e o Adicionar fica desabilitado.',
      inputs: { soTypeId: 2 },
      acao: (aba) => aba.open('new'),
    },
    'Vincular': {
      descricao: 'Adicionar > Vincular insumo sugerido: lista só os que ainda não estão neste Tipo OS.',
      inputs: { soTypeId: 2 },
      acao: (aba) => aba.open('link'),
    },
    'Copiar de outro Tipo OS': {
      descricao: 'Adicionar > Copiar de outro Tipo OS: lista os outros Tipos OS.',
      inputs: { soTypeId: 2 },
      acao: (aba) => aba.open('copy'),
    },
    'Filtro sem resultado': {
      descricao: 'Filtro aplicado sem correspondência entre os vinculados: "Nenhum resultado encontrado".',
      inputs: { soTypeId: 7 },
      acao: (aba) => {
        aba.filtersOpen.set(true);
        aba.draftFilters.set({ ...emptySuggestedSupplyFilters(), equipmentCode: { operador: 'contains', valor: 'EQ' } });
        aba.refresh();
      },
    },
    'Carregando': {
      descricao: 'Depois de clicar em Atualizar.',
      inputs: { soTypeId: 2 },
      acao: (aba) => aba.loading.set(true),
    },
  },
});
