import { Component } from '@angular/core';
import { SeriesList } from './series/series-list/series-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SeriesList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}