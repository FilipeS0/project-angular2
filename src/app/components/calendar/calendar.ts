import { Component } from '@angular/core';
import { Head } from './head/head';

@Component({
  selector: 'app-calendar',
  imports: [Head],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class Calendar {}
