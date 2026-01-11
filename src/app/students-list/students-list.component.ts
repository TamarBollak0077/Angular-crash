import { Component, OnInit } from '@angular/core';
import { Student } from '../models/student.model';
import { AcademicYear } from '../models/academic-year.enum';
import { StudentService } from '../student.service';
import { StudentAbsenceDaysSumService } from '../student-abcense-days-sum.service';

@Component({
  selector: 'app-students-list',
  templateUrl: './students-list.component.html',
  styleUrls: ['./students-list.component.css']
})
export class StudentsListComponent implements OnInit {

  selectedStudent: Student | null = null;
  isNewStudent: boolean = false;
  savedStudent: Student | null = null;

  constructor(private _studentService: StudentService, private _studentAbsenceDaysSumService: StudentAbsenceDaysSumService) { }

  students: Student[] = [];
  isLoading: boolean = true;

  async ngOnInit() {
    this.isLoading = true;
    this.students = await this._studentService.Students;
    this.isLoading = false;
  }

  getTotalAbsenceDays(student: Student): number {
    return student.absences.reduce((sum, a) => sum + a.daysCount, 0);
  }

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
    const newStudent = new Student(newId, '', '', '', true, [], null);
    this.selectedStudent = newStudent;
  }

  handleSaveStudent(savedStudent: Student) {

    // עדכון מערך הסטודנטים המקומי
    const index = this.students.findIndex(s => s.id === savedStudent.id);
    if (index !== -1) {
      this.students[index] = { ...savedStudent, absences: [...savedStudent.absences] };
    } else {
      this.students.push({ ...savedStudent, absences: [...savedStudent.absences] });
    }

    this.isNewStudent = false;
    this.selectedStudent = null;
    this.savedStudent = savedStudent;

    setTimeout(() => this.savedStudent = null, 5000);
  }



  average(grades: number[]): number {
    if (grades.length === 0) return 0;
    const sum = grades.reduce((acc, grade) => acc + grade, 0);
    return sum / grades.length;
  }


}
