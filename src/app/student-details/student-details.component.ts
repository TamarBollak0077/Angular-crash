import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../student.model';

@Component({
  selector: 'app-student-details',
  templateUrl: './student-details.component.html',
  styleUrls: ['./student-details.component.css']
})
export class StudentDetailsComponent {

  @Input()
  student: Student | null = null;
  @Input()
  isNew: boolean = false;

  @Output()
  onSaveNewStudent: EventEmitter<Student> = new EventEmitter<Student>();

  gradesInput: string = '';

  ngOnChanges() {
  if (this.student) {
    this.gradesInput = this.student.grades?.join(', ') ?? '';
  }
}

ngDoCheck() {
  if (this.isNew && this.student) {
    this.student.grades = this.gradesInput
      .split(',')
      .map(g => g.trim())
      .filter(g => g.length > 0);
  }
}

saveNewStudent() {
  this.onSaveNewStudent.emit(this.student!);
}
}