export class Absence {
  startDate: Date;
  daysCount: number;

  constructor(startDate: Date, daysCount: number) {
    this.startDate = startDate;
    this.daysCount = daysCount;
  }
}