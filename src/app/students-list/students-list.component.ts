import { Component } from '@angular/core';
import { Student } from '../student.model';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.component.html',
  styleUrls: ['./students-list.component.css']
})
export class StudentsListComponent {

  selectedStudent: Student | null = null;
  isNewStudent: boolean = false;

  editStudent(studentToShow: Student) {
    this.isNewStudent = false;
    this.selectedStudent = studentToShow;
  }

  deleteStudent(id: number) {
    this.students = this.students.filter(student => student.id !== id);
  }

  addNewStudent() {
    this.isNewStudent = true;
    const newId = this.students.length > 0 ? Math.max(...this.students.map(s => s.id)) + 1 : 1;
    const newStudent = new Student(newId, 'New Student', 'Unknown Address', '000-0000', true, [], null);
    this.selectedStudent = newStudent;
  }

  handleSaveNewStudent(newStudent: Student) {
    this.students.push(newStudent);
    this.isNewStudent = false;
    this.selectedStudent = null;
  }

  students: Student[] = [
    new Student(1, 'Alice Johnson', '123 Maple St', '555-1234', true, ['A', 'B+', 'A-'], null),
    new Student(2, 'Bob Smith', '456 Oak St', '555-5678', false, ['B', 'C+', 'B-'], new Date('2023-05-15')),
    new Student(3, 'Charlie Brown', '789 Pine St', '555-8765', true, ['A+', 'A', 'A'], null),
    new Student(4, 'Diana Prince', '321 Elm St', '555-4321', true, ['B-', 'B', 'C+'], null),
  ];
}
