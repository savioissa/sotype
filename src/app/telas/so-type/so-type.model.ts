/** O que o Tipo OS exige no endereço. Definido fora do cadastro (só leitura nas telas). */
export type SoTypeRequirement = 'installation' | 'uninstallation' | 'installed-asset';

/** Tipo da Classe de OS. Valores da planilha de tags (tipoClasseOS.*). */
export type SoClassType = 'installation' | 'corrective' | 'preventive';

/** Cadastros referenciados pelo Tipo OS: todos têm a mesma forma (id + nome). */
export interface SoTypeType {
  id: number;
  name: string;
}

export interface SoTypeDescription {
  id: number;
  name: string;
}

export interface SoTypeTechnology {
  id: number;
  name: string;
}

export interface SoTypeDetail {
  id: number;
  name: string;
}

export interface SoClass {
  id: number;
  name: string;
  /** O "Tipo de Classe OS" exibido no Tipo OS vem daqui. */
  classType: SoClassType;
}

/** Tipo OS como está guardado: referências por id. */
export interface SoType {
  id: number;
  code: string;
  summary: string;
  typeId: number;
  descriptionId: number;
  technologyId: number;
  detailId: number;
  /** Registros antigos podem estar sem classe (exibido como "--"). */
  classId: number | null;
  requires: SoTypeRequirement | null;
  /** Insumos sugeridos vinculados (N:N: um insumo sugerido pode estar em vários Tipos OS). */
  suggestedSupplyIds: number[];
  /** Conjuntos de insumos sugeridos vinculados (N:N, independentes dos insumos avulsos). */
  suggestedSupplySetIds: number[];
}

/** Tipo OS pronto para exibir: referências já resolvidas em nomes. */
export interface SoTypeView {
  id: number;
  code: string;
  summary: string;
  typeName: string;
  descriptionName: string;
  technologyName: string;
  detailName: string;
  className: string | null;
  classType: SoClassType | null;
  requires: SoTypeRequirement | null;
}

/** Valores editáveis no formulário (cadastro e edição na home). */
export interface SoTypeFormValue {
  code: string;
  summary: string;
  typeId: number | null;
  descriptionId: number | null;
  technologyId: number | null;
  detailId: number | null;
  classId: number | null;
}

/** Estado do aviso de unicidade da combinação Tipo + Descrição + Tecnologia + Detalhe. */
export type SoTypeUniquenessState = 'info' | 'error' | 'success';

/** Tags de tradução de cada valor de "Requer". */
export const REQUIREMENT_LABELS: Record<SoTypeRequirement, string> = {
  installation: 'portal.sohome.label.installation',
  uninstallation: 'portal.sohome.label.uninstallation',
  'installed-asset': 'iclass.generic.label.installed-asset-at-address',
};

/** Tags de tradução de cada tipo de classe. */
export const CLASS_TYPE_LABELS: Record<SoClassType, string> = {
  installation: 'tipoClasseOS.instalacao',
  corrective: 'tipoClasseOS.corretiva',
  preventive: 'tipoClasseOS.preventiva',
};

export function emptySoTypeForm(): SoTypeFormValue {
  return {
    code: '',
    summary: '',
    typeId: null,
    descriptionId: null,
    technologyId: null,
    detailId: null,
    classId: null,
  };
}
