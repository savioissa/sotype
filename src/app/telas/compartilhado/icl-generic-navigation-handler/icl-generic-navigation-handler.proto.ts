import { ajustar } from '../../../prototipador/teste/ajustar';
import { IclGenericNavigationHandlerComponent } from './icl-generic-navigation-handler.component';

export default ajustar(IclGenericNavigationHandlerComponent, {
  estados: {
    'Sem rota': {
      descricao: 'Sem rota: só emite "aberto" (registro sem página neste protótipo).',
      inputs: { nomeRegistro: 'INSTALAÇÃO FIBRA' }
    },
    'Com rota': {
      descricao: 'Abre a página do registro na hora, sem carregamento no botão; a página trata o carregamento e o registro inexistente.',
      inputs: { nomeRegistro: 'ATENDIMENTO DE EMERGÊNCIA', rota: ['/so-types', 2] }
    },
    Desabilitado: { inputs: { nomeRegistro: 'ATENDIMENTO DE EMERGÊNCIA', desabilitado: true } }
  }
});
