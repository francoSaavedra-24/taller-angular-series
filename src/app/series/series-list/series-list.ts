import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Serie } from '../serie';
import { SeriesService } from '../series';

@Component({
  selector: 'app-series-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './series-list.html',
  styleUrl: './series-list.css'
})
export class SeriesList implements OnInit {
  series: Serie[] = [];
  promedioTemporadas: number = 0;

  constructor(private seriesService: SeriesService) {}

  ngOnInit(): void {
    this.cargarSeries();
  }

  cargarSeries(): void {
    this.seriesService.getSeries().subscribe((data) => {
      this.series = data;
      this.calcularPromedioTemporadas();
    });
  }

  calcularPromedioTemporadas(): void {
    let totalTemporadas = 0;

    for (let serie of this.series) {
      totalTemporadas += serie.seasons;
    }

    this.promedioTemporadas = totalTemporadas / this.series.length;
  }
}