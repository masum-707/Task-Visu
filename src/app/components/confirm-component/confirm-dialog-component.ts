import { Component, ElementRef, effect, inject, viewChild } from '@angular/core';
import { ConfirmService } from '../../services/confirm-service/confirm-service';


@Component({
  selector: 'app-confirm-dialog',
   standalone: true,
  styleUrl: './confirm-dialog-component.css',
 templateUrl:"./confirm-dialog-component.html"
})
export class ConfirmDialogComponent {
  confirmService = inject(ConfirmService);
  dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  constructor() {
    effect(() => {
      const el = this.dialog().nativeElement;
      if (this.confirmService.isOpen()) {
        if (!el.open) el.showModal();
      } else {
        if (el.open) el.close();
      }
    });
  }

  onCancel(event: Event) {
    event.preventDefault(); 
    this.confirmService.respond(false);
  }
}
