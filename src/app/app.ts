import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { BasicSignal } from "./component/basic-signal/basic-signal";
import { Writablesignal } from "./component/writablesignal/writablesignal";

@Component({
  selector: 'app-root',
  imports: [CommonModule, Writablesignal],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('basic_Signal');
}
