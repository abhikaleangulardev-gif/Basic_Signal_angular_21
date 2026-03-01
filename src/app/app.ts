import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BasicSignal } from "./component/basic-signal/basic-signal";

@Component({
  selector: 'app-root',
  imports: [CommonModule, BasicSignal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basic_Signal');
}
