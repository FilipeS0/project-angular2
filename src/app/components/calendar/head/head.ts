import { Component } from '@angular/core';

@Component({
  selector: 'app-head',
  imports: [],
  templateUrl: './head.html',
  styleUrl: './head.css',
})
export class Head {
  nextMonth() {
    throw new Error('Method not implemented.');
  }
  previousMonth() {
    throw new Error('Method not implemented.');
  }
  year: number = 2026;
  month: string = 'January';
}
