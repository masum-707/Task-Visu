import { Component, effect, HostListener, inject, OnInit } from '@angular/core';
import { Sidebar } from '../../services/sidebar-service/sidebar';
import { TaskService } from '../../services/task-service/task-service';
import { ApiService } from '../../services/api-service/api-service';
import { PaginationComponent } from '../pagination-component/pagination-component';
import { AuthService } from '../../services/auth-service/auth-service';
import { SearchBar } from '../searchbar-component/search-bar';
import { SortingService } from '../../services/sorting-service/sorting-service';
import { Sorting } from '../sorting/sorting';
import { LocalStorage } from '../../services/localStorage-service/local-storage';
import { config } from '../../config/config';

@Component({
  selector: 'app-task-component',
  imports: [PaginationComponent, SearchBar, Sorting],
  templateUrl: './task-component.html',
  styleUrl: './task-component.css',
})
export class TaskComponent implements OnInit {
  apiService = inject(ApiService);
  taskService = inject(TaskService);
  sidebarService = inject(Sidebar);
  authService = inject(AuthService);
  sortingService = inject(SortingService);
  localStorage = inject(LocalStorage);

  constructor() {
    // effect(() => {
    //   this.localStorage.saveCustomizeInfo({
    //   })
    // })
  }

  handleHeaderClick(event: MouseEvent): void {
    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const header = target.closest<HTMLTableCellElement>('th[data-id]');
    const datasetId = header?.dataset['id'];
    if (header && datasetId) {
      this.sortingService.openSortingDialog(datasetId, header.getBoundingClientRect());
    }
  }

  isSortedColumn(datasetId: string): boolean {
    return (
      this.sortingService.appliedSortColumn() === datasetId &&
      this.taskService.sortType() !== ''
    );
  }

  @HostListener('document:click', ['$event'])
  handleDocumentClick(event: MouseEvent): void {
    if (!this.sortingService.isSortingActive()) {
      return;
    }

    const target = event.target;
    if (target instanceof Element && target.closest('th[data-id], app-sorting .card')) {
      return;
    }

    this.sortingService.closeSortingDialog();
  }

  // async ngOnInit() {
  //   const result = await this.taskService.getTaskService();
  //   if (result.length) {
  //     this.totalTasks = result.total;
  //     this.taskList = result.data.map((task: task) => new Task(task));
  //   }
  // }

  ngOnInit(): void {
    // this.taskService.getTask(
    //   this.taskService.page(),
    //   this.taskService.text(),
    //   this.taskService.sortType(),
    //   this.taskService.sortBy(),
    // );
  }
  // ngAfterViewChecked(): void {
  //   //Called after every check of the component's view. Applies to components only.
  //   //Add 'implements AfterViewChecked' to the class.
  //   console.log(this.taskService.taskList());
  // }
}
