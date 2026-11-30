import { Component, EventEmitter, Input, Output, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextModule } from 'primeng/inputtext';

import { SoTypeFormValue, SoTypeUniquenessState, emptySoTypeForm } from '../so-type.model';
import { SoTypeService } from '../so-type.service';
import { SoTypeUniquenessNoticeComponent } from './so-type-uniqueness-notice.component';

/** Todos os campos são obrigatórios. */
export function isSoTypeFormComplete(value: SoTypeFormValue): boolean {
  return (
    value.code.trim() !== '' &&
    value.summary.trim() !== '' &&
    value.typeId !== null &&
    value.descriptionId !== null &&
    value.technologyId !== null &&
    value.detailId !== null &&
    value.classId !== null
  );
}

function hasCombination(value: SoTypeFormValue): boolean {
  return value.typeId !== null && value.descriptionId !== null && value.technologyId !== null && value.detailId !== null;
}

/** Campos do Tipo OS, usados no cadastro e na edição pela home. */
@Component({
  selector: 'app-so-type-form',
  standalone: true,
  imports: [FormsModule, TranslateModule, DropdownModule, InputTextModule, SoTypeUniquenessNoticeComponent],
  templateUrl: './so-type-form.component.html',
  styleUrl: './so-type-form.component.css',
})
export class SoTypeFormComponent {
  private readonly service = inject(SoTypeService);

  model: SoTypeFormValue = emptySoTypeForm();

  @Input() set value(value: SoTypeFormValue | null) {
    this.model = { ...(value ?? emptySoTypeForm()) };
  }

  /** Só leitura: campos desabilitados e sem o aviso de unicidade (home fora da edição). */
  @Input() readonly = false;

  /** Na edição, o próprio registro não conta como combinação repetida. */
  @Input() currentId: number | null = null;

  @Output() valueChange = new EventEmitter<SoTypeFormValue>();

  readonly typeOptions = this.service.types;
  readonly descriptionOptions = this.service.descriptions;
  readonly technologyOptions = this.service.technologies;
  readonly detailOptions = this.service.details;
  readonly classOptions = this.service.classes;

  get uniqueness(): SoTypeUniquenessState {
    if (!hasCombination(this.model)) {
      return 'info';
    }
    return this.service.isCombinationTaken(this.model, this.currentId) ? 'error' : 'success';
  }

  set<K extends keyof SoTypeFormValue>(key: K, value: SoTypeFormValue[K]): void {
    this.model = { ...this.model, [key]: value };
    this.valueChange.emit(this.model);
  }
}
