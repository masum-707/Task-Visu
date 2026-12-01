import { BaseChartDirective } from 'ng2-charts';
import { ChartData,ChartOptions } from 'chart.js';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-pie-chart',
  imports: [BaseChartDirective],
  templateUrl: './pie-chart.html',
  styleUrl: './pie-chart.css',
})
export class PieChart {

    chartData = input.required<ChartData<'pie', number[], string>>();
}
