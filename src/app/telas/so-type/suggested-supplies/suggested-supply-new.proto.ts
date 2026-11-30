import { ajustar } from '../../../prototipador/teste/ajustar';
import { SuggestedSupplyNewComponent } from './suggested-supply-new.component';

const switchDeRede = { kind: 'material', id: 1, code: '1466', description: 'Switch de rede (8 portas)', unit: 'UND', category: null, equipmentTypeName: null };

export default ajustar(SuggestedSupplyNewComponent, {
  estados: {
    'Vazio': {
      descricao: 'Formulário em branco: escolha do insumo aberta na aba Material, Salvar desabilitado.',
      inputs: { value: null },
    },
    'Insumo escolhido': {
      descricao: 'Insumo escolhido ("Insumo* | Alterar") e quantidades válidas: Salvar habilitado.',
      inputs: { value: { code: '1234', suggestedQuantity: 40, lowerQuantity: 30, upperQuantity: 50, supply: switchDeRede } },
    },
    'Superior menor que a inferior': {
      descricao: 'Qtd. Superior menor que a Qtd. Inferior: erro abaixo do campo.',
      inputs: { value: { code: '1234', suggestedQuantity: 40, lowerQuantity: 50, upperQuantity: 30, supply: switchDeRede } },
    },
    'Sugerida fora do intervalo': {
      descricao: 'Qtd. Sugerida fora do intervalo entre a inferior e a superior: erro abaixo do campo.',
      inputs: { value: { code: '1234', suggestedQuantity: 80, lowerQuantity: 30, upperQuantity: 50, supply: switchDeRede } },
    },
    'Quantidade zero': {
      descricao: 'Quantidades precisam ser maiores que zero.',
      inputs: { value: { code: '1234', suggestedQuantity: 0, lowerQuantity: 0, upperQuantity: 50, supply: null } },
    },
  },
  limites: {
    'value.code': { min: 1, max: 60 },
  },
});
