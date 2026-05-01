import {Component, OnInit} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import { ChangeDetectorRef } from '@angular/core';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-ex1',
  imports: [
    FormsModule
  ],
  templateUrl: './ex1.html',
  styleUrl: './ex1.css',
})
export class Ex1 implements OnInit {
  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}


  carpetasArchivos: string[] = [];
  NombreFixero = '';
  contenido = '';
  rutaEx10 = '';
  cantFitxeros = 0;
  cantCarpetas = 0;


  ngOnInit() {
    //this.http.post('http://localhost:3000/HolaKevinTimus', { }).subscribe();

    this.http.post('http://localhost:3000/HolaKevinTimus', {
      text: 'Kevin Timus'
    }).subscribe();

    this.http.post('http://localhost:3000/crearCarpeta', {}).subscribe();

    this.http.get<string[]>('http://localhost:3000/tree').subscribe( data => {
      this.carpetasArchivos = data;
      this.cdr.detectChanges();
      console.log(this.carpetasArchivos);
    });

    this.http.post<{contenido: string}>('http://localhost:3000/contenido', {}).subscribe(data => {
      this.contenido = data.contenido;
      console.log(this.contenido);
      this.cdr.detectChanges();
    });
  }

  /*
  copiar() {
    this.http.post('http://localhost:3000/copiar', { NombreFixero: this.NombreFixero }).subscribe();
  }

   */

  copiar() {
    this.http.post('http://localhost:3000/copiarYNombre', { NombreFixero: this.NombreFixero }).subscribe();
  }

  contar() {
    this.http.get<any>(`http://localhost:3000/contar?ruta=${this.rutaEx10}`).subscribe(data => {
      this.cantFitxeros = data.cantFitx;
      this.cantCarpetas = data.cantCarp;
    });
  }

  nomFitxer = '';

  onFileSelected(event: any) {
    const fitxer = event.target.files[0];
    this.nomFitxer = fitxer.name;
    console.log(fitxer.name);
  }
}


