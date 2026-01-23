import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-head',
  imports: [],
  templateUrl: './head.html',
  styleUrl: './head.css',
})
export class Head implements OnInit {
  dateToday: Date = new Date();

  day: number = this.dateToday.getDay();
  month: number = this.dateToday.getMonth();
  monthString: string = this.dateToday.toLocaleString('default', { month: 'long' });
  year: number = this.dateToday.getFullYear();
  daysInMonth: number = new Date(this.year, this.month + 1, 0).getDate();

  startWeekDay = new Date(this.year, this.month, 1).getDay();
  days: number[] = [];

  ngOnInit(): void {
    this.dateToday = new Date();
    this.generateMonth();
  }

  nextMonth() {
    this.dateToday.setMonth(this.dateToday.getMonth() + 1);
    this.update();
  }
  previousMonth() {
    this.dateToday.setMonth(this.dateToday.getMonth() - 1);
    this.update();
  }

  update(): void {
    this.days = [];
    this.monthString = this.dateToday.toLocaleString('default', { month: 'long' });
    this.year = this.dateToday.getFullYear();
    this.startWeekDay = new Date(this.year, this.month, 1).getDay();

    this.generateMonth();
  }

  generateMonth(): void {
    for (let i = 0; i < this.startWeekDay; i++) {
      this.days.push(0);
    }

    for (let day = 1; day <= this.daysInMonth; day++) {
      this.days.push(day);
    }
  }
}
