import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Ex1} from '../ex/ex1';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Ex1],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('SistemaFitxers');
}
