import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { PrimeTemplate } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';
import { MultiSelectModule } from 'primeng/multiselect';

import { FiltroTexto, OpcaoOperador, filtroTextoVazio, operadoresTexto } from '../../compartilhado/filtro-texto';
import { CLASS_TYPE_LABELS, REQUIREMENT_LABELS } from '../so-type.model';
import { SoTypeService } from '../so-type.service';
import { SoTypeFilters, emptySoTypeFilters } from './so-type-filters';

type TextField = 'code' | 'summary';
type MultiField = Exclude<keyof SoTypeFilters, TextField>;

/** Uma opção de escolha múltipla. `label` é texto pronto ou, com `translateLabel`, uma tag. */
interface MultiOption {
  value: string;
  label: string;
  translateLabel: boolean;
}

interface MultiFilter {
  field: MultiField;
  label: string;
  options: MultiOption[];
}

/**
 * Filtro da lista de Tipos OS.
 * `parte="painel"` mostra os campos (botão Filtro ligado); `parte="chips"` mostra "Filtros selecionados".
 * Nada aqui muda a lista: quem usa aplica o filtro no "Atualizar".
 */
@Component({
  selector: 'app-so-type-filter',
  standalone: true,
  imports: [FormsModule, TranslateModule, PrimeTemplate, ButtonModule, ChipModule, DropdownModule, InputTextModule, MultiSelectModule],
  templateUrl: './so-type-filter.component.html',
  styleUrl: './so-type-filter.component.css',
})
export class SoTypeFilterComponent {
  private readonly service = inject(SoTypeService);

  /** Filtro em edição. */
  @Input({ required: true }) filtro: SoTypeFilters = emptySoTypeFilters();
  @Input() parte: 'painel' | 'chips' = 'painel';

  @Output() filtroChange = new EventEmitter<SoTypeFilters>();

  protected readonly operadores = operadoresTexto();

  protected readonly textFilters: { field: TextField; label: string }[] = [
    { field: 'code', label: 'portal.generic.label.code' },
    { field: 'summary', label: 'portal.generic.label.summary' },
  ];

  protected readonly multiFilters: MultiFilter[] = [
    { field: 'requires', label: 'iclass.generic.label.so-type-requires', options: tagOptions(REQUIREMENT_LABELS) },
    { field: 'typeNames', label: 'iclass.generic.label.so-type-type', options: nameOptions(this.service.types) },
    { field: 'descriptionNames', label: 'iclass.generic.label.so-type-description', options: nameOptions(this.service.descriptions) },
    { field: 'technologyNames', label: 'iclass.generic.label.so-type-technology', options: nameOptions(this.service.technologies) },
    { field: 'detailNames', label: 'iclass.generic.label.so-type-detail', options: nameOptions(this.service.details) },
    { field: 'classNames', label: 'portal.generic.label.service-class', options: nameOptions(this.service.classes) },
    { field: 'classTypes', label: 'iclass.generic.label.so-class-type', options: tagOptions(CLASS_TYPE_LABELS) },
  ];

  protected get filledText(): { field: TextField; label: string }[] {
    return this.textFilters.filter((f) => this.filtro[f.field].valor.trim());
  }

  protected get filledMulti(): MultiFilter[] {
    return this.multiFilters.filter((f) => this.filtro[f.field].length > 0);
  }

  protected get hasChips(): boolean {
    return this.filledText.length > 0 || this.filledMulti.length > 0;
  }

  protected operador(field: TextField): OpcaoOperador {
    return this.operadores.find((o) => o.valor === this.filtro[field].operador) ?? this.operadores[0];
  }

  /** Valores escolhidos, na ordem das opções (tags ainda não traduzidas quando `translateLabel`). */
  protected selectedOptions(filter: MultiFilter): MultiOption[] {
    const values = this.filtro[filter.field] as string[];
    return filter.options.filter((o) => values.includes(o.value));
  }

  protected changeText(field: TextField, change: Partial<FiltroTexto>): void {
    this.emit({ ...this.filtro, [field]: { ...this.filtro[field], ...change } });
  }

  protected changeMulti(field: MultiField, values: string[] | null): void {
    this.emit({ ...this.filtro, [field]: values ?? [] });
  }

  protected removeText(field: TextField): void {
    this.emit({ ...this.filtro, [field]: filtroTextoVazio() });
  }

  protected clear(): void {
    this.emit(emptySoTypeFilters());
  }

  private emit(filtro: SoTypeFilters): void {
    this.filtro = filtro;
    this.filtroChange.emit(filtro);
  }
}

function nameOptions(list: { name: string }[]): MultiOption[] {
  return list.map((entry) => ({ value: entry.name, label: entry.name, translateLabel: false }));
}

function tagOptions(labels: Record<string, string>): MultiOption[] {
  return Object.entries(labels).map(([value, tag]) => ({ value, label: tag, translateLabel: true }));
}
