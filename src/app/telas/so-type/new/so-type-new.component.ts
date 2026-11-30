import { Component, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { ConfirmDialogModule } from 'primeng/confirmdialog';

import { ComSaidaProtegida } from '../../compartilhado/sair-sem-salvar.guard';
import { DISCARD_NEW, confirmDiscard } from '../confirm-discard';
import { SoTypeFormComponent, isSoTypeFormComplete } from '../form/so-type-form.component';
import { SoTypeFormValue, emptySoTypeForm } from '../so-type.model';
import { SoTypeService } from '../so-type.service';

/**
 * Página "Novo Tipo OS". Salvar abre a home do registro criado.
 * Cancelar (ou sair por outro caminho) com algo preenchido pede confirmação; vazio, sai direto.
 */
@Component({
  selector: 'app-so-type-new',
  standalone: true,
  imports: [TranslateModule, ButtonModule, ConfirmDialogModule, SoTypeFormComponent],
  providers: [ConfirmationService],
  templateUrl: './so-type-new.component.html',
  styleUrl: './so-type-new.component.css',
})
export class SoTypeNewComponent implements ComSaidaProtegida {
  private readonly service = inject(SoTypeService);
  private readonly router = inject(Router);
  private readonly messages = inject(MessageService);
  private readonly confirmation = inject(ConfirmationService);
  private readonly translate = inject(TranslateService);

  readonly value = signal<SoTypeFormValue>(emptySoTypeForm());

  readonly canSave = computed(
    () => isSoTypeFormComplete(this.value()) && !this.service.isCombinationTaken(this.value()),
  );

  /** Saída já decidida (Cancelar confirmado ou criação concluída): a rota não pergunta de novo. */
  private released = false;

  private get hasUnsavedData(): boolean {
    const v = this.value();
    return (
      v.code.trim() !== '' ||
      v.summary.trim() !== '' ||
      [v.typeId, v.descriptionId, v.technologyId, v.detailId, v.classId].some((id) => id !== null)
    );
  }

  /** Guard da rota: com dados não salvos, a mesma confirmação do Cancelar. */
  podeSair(): boolean | Promise<boolean> {
    return this.released || !this.hasUnsavedData || confirmDiscard(this.confirmation, this.translate, DISCARD_NEW);
  }

  async cancel(): Promise<void> {
    if (this.hasUnsavedData && !(await confirmDiscard(this.confirmation, this.translate, DISCARD_NEW))) {
      return;
    }
    this.released = true;
    this.router.navigate(['/so-types']);
  }

  save(): void {
    if (!this.canSave()) {
      return;
    }
    const created = this.service.create(this.value());
    this.messages.add({ severity: 'success', summary: this.translate.instant('iclass.generic.label.so-type-created'), life: 4000 });
    this.released = true;
    // replaceUrl: o "voltar" do navegador não reabre o cadastro
    this.router.navigate(['/so-types', created.id], { replaceUrl: true });
  }
}
