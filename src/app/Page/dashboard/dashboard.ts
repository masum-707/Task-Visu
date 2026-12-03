import { Component, computed, inject, signal } from '@angular/core';
import { CardComponent } from '../../components/card-component/card-component';
import { Chart, ChartData, registerables } from 'chart.js';
import { ApiService } from '../../services/api-service/api-service';
import { PieChart } from '../../components/charts/pie-chart/pie-chart';
import { FormsModule } from '@angular/forms';
import { Sidebar } from '../../services/sidebar-service/sidebar';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  imports: [CardComponent, PieChart, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  apiService = inject(ApiService);
  sidebarService = inject(Sidebar);
  allTasks = signal<number>(0);
  overDueTask = signal<number>(0);
  activeTasks = signal<number>(0);
  teamTask = signal<number>(0);
  start = signal<string>('');
  end = signal<string>('');

  constructor() {
    this.apiService.getTaskOverview().then((overview: any) => {
      // console.log(overview);
      this.allTasks.update((value) => (value = overview.allTasks));
      this.overDueTask.update((value) => (value = overview.overDueTasks));
      this.activeTasks.update((value) => (value = overview.ongoingTasks));
      this.teamTask.update((value) => (value = overview.teamTasks.length));
    });
  }

  handleOverview() {
    this.apiService.getTaskOverview(this.start(), this.end()).then((overview: any) => {
      // console.log(overview);
      this.allTasks.update((value) => (value = overview.allTasks));
      this.overDueTask.update((value) => (value = overview.overDueTasks));
      this.activeTasks.update((value) => (value = overview.ongoingTasks));
      this.teamTask.update((value) => (value = overview.teamTasks.length));
    });
    // console.log('start date', this.start());
    // console.log('end date', this.end());
  }

  taskData = computed<ChartData<'pie', number[], string>>(() => ({
    labels: ['All task', 'Over Due', 'Active task', 'Team task'],
    datasets: [
      {
        data: [this.allTasks(), this.overDueTask(), this.activeTasks(), this.teamTask()],
        backgroundColor: ['#008234', '#36A2EB', '#2f17cd', '#180a2c'],
      },
    ],
  }));
}
