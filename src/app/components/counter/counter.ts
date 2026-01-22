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
  public daysChecked: DayRecord[] = [];
  weeks: number[] = [];
  streak: number = 0;
  checkedTotal: number = 0;

  addDay(): void {
    const todayDate: Date = new Date();
    this.checkedTotal++;

    const newEntry: DayRecord = {
      day: todayDate.getDate(),
      month: todayDate.getMonth() + 1,
      weekDay: todayDate.getDay(),
    };

    this.daysChecked.push(newEntry);
  }
}

// I need to persist it on localstorage
// I need to make it to create a circle green if the array is greater than 1 and the user didnt chack today
// I need to make a counter of streak and days checked
