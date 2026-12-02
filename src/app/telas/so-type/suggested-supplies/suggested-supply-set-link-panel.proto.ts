import { ajustar } from '../../../prototipador/teste/ajustar';
import { SuggestedSupplySetLinkPanelComponent } from './suggested-supply-set-link-panel.component';

export default ajustar(SuggestedSupplySetLinkPanelComponent, {
  estados: {
    'Todos já vinculados': {
      descricao: 'Há conjuntos cadastrados, mas todos já estão neste Tipo OS.',
      inputs: { candidates: [], hasRegisteredSets: true },
    },
    'Nenhum conjunto cadastrado': {
      descricao: 'Não existe nenhum conjunto no sistema: "Nenhum conjunto de insumos cadastrado".',
      inputs: { candidates: [], hasRegisteredSets: false },
    },
  },
});
