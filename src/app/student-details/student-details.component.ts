import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student } from '../models/student.model';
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

  gradesInput: number[] = [];

  ngOnChanges() {
  if (this.student) {
    this.gradesInput = this.student.grades ?? [];
  }
}

ngDoCheck() {
  if (this.isNew && this.student) {
    this.student.grades = this.gradesInput;
  }
}

saveNewStudent() {
  this.onSaveNewStudent.emit(this.student!);
}
}