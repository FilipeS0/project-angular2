import { Component } from '@angular/core';
import { Head } from './head/head';
import { Body } from './body/body';

@Component({
  selector: 'app-calendar',
  imports: [Head, Body],
  templateUrl: './calendar.html',
  styleUrl: './calendar.css',
})
export class Calendar {}
