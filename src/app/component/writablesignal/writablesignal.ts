import { Component, computed, effect, OnInit, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-writablesignal',
  imports: [],
  templateUrl: './writablesignal.html',
  styleUrl: './writablesignal.css',
})
export class Writablesignal implements OnInit {
  myFullName: WritableSignal<string> = signal<string>('Abhishek Kale');

  // effect method
  constructor() {
    effect(() => console.log('myCounter value >>>>', this.myCounter()));
    effect(() => console.log('myTotal value >>>>', this.myTotal()));
  }

  ngOnInit(): void { }

  myCounter: WritableSignal<number> = signal<number>(0);
  // 1. set method
  onChangeFullName() {
    setTimeout(() => {
      this.myFullName.set('mohit kale');
    }, 3000)
  }

  // update method

  onDecrement() {
    if (this.myCounter()) {
      this.myCounter.update((current) => current - 1);
    }
  }

  onIncrement() {
    this.myCounter.update((current) => current + 1);
  }

  // computed method
  myTotal = computed(() => this.myCounter() * 2);
}
