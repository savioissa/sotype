import { FiltroTexto, atendeFiltroTexto, filtroTextoVazio } from '../../compartilhado/filtro-texto';
import { SoClassType, SoTypeRequirement, SoTypeView } from '../so-type.model';

/** Filtro da lista: texto com operador em Código e Resumo; escolha múltipla nos demais. */
export interface SoTypeFilters {
  code: FiltroTexto;
  summary: FiltroTexto;
  requires: SoTypeRequirement[];
  typeNames: string[];
  descriptionNames: string[];
  technologyNames: string[];
  detailNames: string[];
  classNames: string[];
  classTypes: SoClassType[];
}

/** Função, não constante: a aba Dados leria um objeto exportado como entidade. */
export function emptySoTypeFilters(): SoTypeFilters {
  return {
    code: filtroTextoVazio(),
    summary: filtroTextoVazio(),
    requires: [],
    typeNames: [],
    descriptionNames: [],
    technologyNames: [],
    detailNames: [],
    classNames: [],
    classTypes: [],
  };
}

/** Vários filtros se combinam com E; lista vazia numa escolha múltipla aceita tudo. */
export function matchesSoTypeFilters(item: SoTypeView, f: SoTypeFilters): boolean {
  return (
    atendeFiltroTexto(item.code, f.code) &&
    atendeFiltroTexto(item.summary, f.summary) &&
    inList(item.requires, f.requires) &&
    inList(item.typeName, f.typeNames) &&
    inList(item.descriptionName, f.descriptionNames) &&
    inList(item.technologyName, f.technologyNames) &&
    inList(item.detailName, f.detailNames) &&
    inList(item.className, f.classNames) &&
    inList(item.classType, f.classTypes)
  );
}

function inList<T>(value: T | null, selected: T[]): boolean {
  return selected.length === 0 || (value !== null && selected.includes(value));
}
