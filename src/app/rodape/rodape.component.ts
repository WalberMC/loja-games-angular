import { Component } from '@angular/core';

@Component({
  selector: 'app-rodape',
  templateUrl: './rodape.component.html',
  styleUrls: ['./rodape.component.css']
})
export class RodapeComponent {

  autor: string = 'Walber Carvalho';
  ano: number = new Date().getFullYear();
}
