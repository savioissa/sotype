import { ajustar, simularRota } from '../../../prototipador/teste/ajustar';
import { SoTypeHomeComponent } from './so-type-home.component';

export default ajustar(SoTypeHomeComponent, {
  estados: {
    'Consulta': {
      descricao: 'Home de um Tipo OS existente, aba Cadastro, campos só leitura.',
      provedores: [simularRota({ id: '1' })],
    },
    'Em edição': {
      descricao: 'Editar libera os campos na aba Cadastro e troca o botão por Cancelar e Salvar.',
      provedores: [simularRota({ id: '6' })],
      acao: (home) => home.edit(),
    },
    'Aba Insumos sugeridos': {
      descricao: 'Tipo OS com insumos sugeridos vinculados, aberto direto na aba pela URL (?tab=suggested-supplies).',
      provedores: [simularRota({ id: '2' }, { tab: 'suggested-supplies' })],
    },
    'Não encontrado': {
      descricao: 'O id da URL não corresponde a nenhum Tipo OS.',
      provedores: [simularRota({ id: '999' })],
    },
  },
});
