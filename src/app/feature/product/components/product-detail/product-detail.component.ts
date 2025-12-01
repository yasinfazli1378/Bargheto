import { CurrencyPipe } from '@angular/common';
import { Component, effect, ElementRef, Inject, OnInit, signal, ViewChild } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

Chart.register(
  LineController,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Title,
  Tooltip,
  Legend
);


@Component({
  selector: 'app-product-detail',
  imports: [CurrencyPipe],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  @ViewChild('chartCanvas', { static: true }) chartCanvas!: ElementRef<HTMLCanvasElement>;
 salesData = signal([10, 20, 40, 30, 50]);
   private chart!: Chart;
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
 effect(() => {
      const data = this.salesData();

      if (this.chart) {
        this.chart.data.datasets[0].data = data;
        this.chart.update();
      }
    });
  }


  ngOnInit() {
    this.chart = new Chart(this.chartCanvas.nativeElement, {
      type: 'line',
      data: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        datasets: [
          {
            label: 'Sales',
            data: this.salesData(),
            borderColor: '#f2b004',
            tension: 0.3
          }
        ]
      }
    });
  }
}
