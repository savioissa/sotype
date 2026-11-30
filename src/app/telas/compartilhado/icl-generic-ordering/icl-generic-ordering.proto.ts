import { ajustar } from '../../../prototipador/teste/ajustar';
import { IclGenericOrderingComponent } from './icl-generic-ordering.component';

const campos = [
  { valor: 'code', tag: 'portal.generic.label.code' },
  { valor: 'summary', tag: 'portal.generic.label.summary' }
];

export default ajustar(IclGenericOrderingComponent, {
  largura: 900,
  estados: {
    Painel: {
      inputs: { parte: 'painel', campos, tagEntidade: 'iclass.generic.label.so-type', ordenacao: { campo: 'summary', direcao: 'asc' } }
    },
    'Painel sem ordenador': {
      inputs: { parte: 'painel', campos, tagEntidade: 'iclass.generic.label.so-type', ordenacao: null }
    },
    'Ordenadores aplicados': {
      descricao: 'Linha de chips, visível com o painel fechado. Remover o chip ou "Limpar Ordenação" só vale no Atualizar.',
      inputs: { parte: 'chips', campos, tagEntidade: 'iclass.generic.label.so-type', ordenacao: { campo: 'code', direcao: 'desc' } }
    }
  }
});
