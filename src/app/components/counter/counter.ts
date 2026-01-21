import { Component } from '@angular/core';

interface DayRecord {
  day: number;
  month: number;
  weekDay: number;
}

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  public streak: DayRecord[] = [];

  addDay(): void {
    const todayDate: Date = new Date();

    const newEntry: DayRecord = {
      day: todayDate.getDate(),
      month: todayDate.getMonth() + 1,
      weekDay: todayDate.getDay(),
    };

    this.streak.push(newEntry);
  }

  formatingDay(day: number): string {
    return '';
  }
}
