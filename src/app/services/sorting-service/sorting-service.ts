import { inject, Injectable, signal } from '@angular/core';
import { TaskService } from '../task-service/task-service';

@Injectable({
  providedIn: 'root',
})
export class SortingService {
  taskService = inject(TaskService);
  isSortingActive = signal(false);
  dialogPosition = signal({ left: 0, top: 0 });
  appliedSortColumn = signal<string | null>(null);

  closeSortingDialog(): void {
    this.isSortingActive.set(false);
  }

  openSortingDialog(datasetId: string, headerBounds: DOMRect): void {
    const wasOpenForHeader = this.isSortingActive() && this.taskService.sortBy() === datasetId;
    this.taskService.sortBy.set(datasetId);
    const panelWidth = 200;
    const panelHeight = 180;
    const left = Math.max(0, Math.min(headerBounds.left, window.innerWidth - panelWidth));
    const top =
      headerBounds.bottom + panelHeight <= window.innerHeight
        ? headerBounds.bottom
        : Math.max(0, headerBounds.top - panelHeight);

    this.dialogPosition.set({ left, top });
    this.isSortingActive.set(!wasOpenForHeader);
  }

  sortBy(event: Event) {
    event.preventDefault();
    const target = event.target;
    if (!(target instanceof Element)) {
      this.taskService.sortType.set('');
      return;
    }

    const datasetId = target.closest<HTMLButtonElement>('button[data-id]')?.dataset['id'];

    const column = this.taskService.sortBy();
    if (
      datasetId &&
      column &&
      (this.taskService.sortType() !== datasetId || this.appliedSortColumn() !== column)
    ) {
      this.taskService.sortType.set(datasetId);
      this.appliedSortColumn.set(column);
      this.sorting();
    }
  }

  sorting() {
    this.taskService.getTask(
      this.taskService.page(),
      this.taskService.userid(),
      this.taskService.text(),
      this.taskService.sortType(),
      this.taskService.sortBy(),
    );
  }
}
