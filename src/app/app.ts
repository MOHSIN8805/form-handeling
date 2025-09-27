import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormHandeling1 } from "./components/form-handeling1/form-handeling1";
import { FormHandeling2 } from "./components/form-handeling2/form-handeling2";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormHandeling1, FormHandeling2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('form-handeling');
}
