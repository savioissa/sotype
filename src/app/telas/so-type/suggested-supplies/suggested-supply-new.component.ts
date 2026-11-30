import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateModule } from '@ngx-translate/core';
import { ButtonModule } from 'primeng/button';
import { InputNumberModule } from 'primeng/inputnumber';
import { InputTextModule } from 'primeng/inputtext';

import {
  SuggestedSupplyFormErrors,
  SuggestedSupplyFormValue,
  emptySuggestedSupplyForm,
  isSuggestedSupplyFormValid,
  validateSuggestedSupplyForm,
} from './suggested-supply.model';
import { SupplyOptionCardComponent } from './supply-option-card.component';
import { SupplyPickerComponent } from './supply-picker.component';

/** Painel "Novo Insumo Sugerido" dentro da aba. Quem usa cria o registro e o vincula ao Tipo OS. */
@Component({
  selector: 'app-suggested-supply-new',
  standalone: true,
  imports: [FormsModule, TranslateModule, ButtonModule, InputNumberModule, InputTextModule, SupplyPickerComponent, SupplyOptionCardComponent],
  templateUrl: './suggested-supply-new.component.html',
  styleUrl: './suggested-supply-new.component.css',
})
export class SuggestedSupplyNewComponent {
  model: SuggestedSupplyFormValue = emptySuggestedSupplyForm();
  errors: SuggestedSupplyFormErrors = {};
  valid = false;

  /** Valores iniciais (padrão: tudo vazio). */
  @Input() set value(value: SuggestedSupplyFormValue | null) {
    this.apply({ ...(value ?? emptySuggestedSupplyForm()) });
  }

  @Output() save = new EventEmitter<SuggestedSupplyFormValue>();
  /** Cancelar; emite `true` se algo foi preenchido (quem usa pede confirmação antes de descartar). */
  @Output() cancel = new EventEmitter<boolean>();

  get hasData(): boolean {
    const m = this.model;
    return (
      m.code.trim() !== '' ||
      m.suggestedQuantity !== null ||
      m.lowerQuantity !== null ||
      m.upperQuantity !== null ||
      m.supply !== null
    );
  }

  set<K extends keyof SuggestedSupplyFormValue>(key: K, value: SuggestedSupplyFormValue[K]): void {
    this.apply({ ...this.model, [key]: value });
  }

  submit(): void {
    if (this.valid) {
      this.save.emit(this.model);
    }
  }

  private apply(model: SuggestedSupplyFormValue): void {
    this.model = model;
    this.errors = validateSuggestedSupplyForm(model);
    this.valid = isSuggestedSupplyFormValid(model);
  }
}
