import { SuggestedSupplySet } from './suggested-supply.model';

/** Os vínculos com Tipos OS ficam em `SoType.suggestedSupplySetIds`. O 4 não está em nenhum Tipo OS; o 3 está inativo. */
export const suggestedSupplySets: SuggestedSupplySet[] = [
  { id: 1, code: 'Kit Instalação Fibra', status: 'active', suggestedSupplyIds: [1, 3, 4, 8] },
  { id: 2, code: 'Kit Roteador', status: 'active', suggestedSupplyIds: [5, 6] },
  { id: 3, code: 'Kit Painel', status: 'inactive', suggestedSupplyIds: [7, 10, 2] },
  { id: 4, code: 'Kit Emenda', status: 'active', suggestedSupplyIds: [9] },
  { id: 5, code: 'Kit Manutenção Preventiva', status: 'active', suggestedSupplyIds: [4, 8, 9] },
  { id: 6, code: 'Kit Atendimento Emergencial', status: 'active', suggestedSupplyIds: [1, 2, 5] },
  { id: 7, code: 'Kit Retirada', status: 'inactive', suggestedSupplyIds: [5, 7] },
];
