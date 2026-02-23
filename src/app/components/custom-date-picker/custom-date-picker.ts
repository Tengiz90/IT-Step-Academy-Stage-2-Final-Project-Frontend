import { Component, Input, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-custom-date-picker',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './custom-date-picker.html',
  styleUrls: ['./custom-date-picker.css']
})
export class CustomDatePickerComponent implements OnInit {
  // Initialized to null to show placeholders
  day: number | null = null;
  month: number | null = null;
  year: number | null = null;
  

  days: number[] = [];

  @Input() label: string = '';
  
  months = [
    { value: 1, name: 'January' }, { value: 2, name: 'February' }, { value: 3, name: 'March' },
    { value: 4, name: 'April' }, { value: 5, name: 'May' }, { value: 6, name: 'June' },
    { value: 7, name: 'July' }, { value: 8, name: 'August' }, { value: 9, name: 'September' },
    { value: 10, name: 'October' }, { value: 11, name: 'November' }, { value: 12, name: 'December' }
  ];
  
  // Generates last 100 years
  years: number[] = Array.from({ length: 100 }, (_, i) => new Date().getFullYear() - i);

  ngOnInit() {
    this.updateDays(); 
  }

  /**
   * Recalculates the 'days' array based on selected month and year.
   * Triggered every time Month or Year changes in the UI.
   */
  updateDays() {
    let numDays = 31; // Default

    // Ensure we are working with numbers
    const m = this.month ? Number(this.month) : null;
    const y = this.year ? Number(this.year) : null;

    if (m) {
      if (m === 2) {
        // Check for Leap Year
        numDays = (y && this.isLeapYear(y)) ? 29 : 28;
      } else if ([4, 6, 9, 11].includes(m)) {
        numDays = 30;
      }
    }

    this.days = Array.from({ length: numDays }, (_, i) => i + 1);

    // Validation: If user selected 31st then changed to a 30-day month, reset day
    if (this.day && this.day > numDays) {
      this.day = null;
    }
  }

  isLeapYear(year: number): boolean {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
  }

  get selectedDate(): string | null {
    if (this.day && this.month && this.year) {
      return `${this.year}-${String(this.month).padStart(2, '0')}-${String(this.day).padStart(2, '0')}`;
    }
    return null;
  }
}