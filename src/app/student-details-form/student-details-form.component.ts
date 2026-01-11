import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Student } from '../models/student.model';
import { AcademicYear } from '../models/academic-year.enum';
import { Absence } from '../models/absence.model';


@Component({
  selector: 'app-student-details-form',
  templateUrl: './student-details-form.component.html',
  styleUrls: ['./student-details-form.component.css']
})

export class StudentDetailsFormComponent {


  programsList: string[] = ['Computer Science', 'Software Engineering', 'Cyber'];

  academicYearType = AcademicYear;

  private _student?: Student;

  public get student(): Student | undefined {
    return this._student;
  }

  @Input()
  public set student(value: Student | undefined) {
    this._student = value;

    if (this.student) {
      this.studentForm = new FormGroup({
        id: new FormControl(this.student.id),
        name: new FormControl(this.student.name, [
          Validators.required,
          Validators.minLength(2),
          Validators.maxLength(50)
        ]),
        address: new FormControl(this.student.address),
        phone: new FormControl(this.student.phone, [
          Validators.required,
          Validators.pattern(/^\d{3}-\d{4}$/),
        ]),
        isActive: new FormControl(this.student.isActive),
        program: new FormControl(this.student.program, Validators.required),
        academicYear: new FormControl(this.student.academicYear, Validators.required),
        grades: new FormControl(this.student.grades.join(', ')),
        absenceStartDate: new FormControl(null),
        absenceDaysCount: new FormControl(null)
      });
    }
  }

  @Input() totalAbsences: number = 0;

  @Output()
  onSaveStudent: EventEmitter<Student> = new EventEmitter<Student>();

  studentForm: FormGroup = new FormGroup({});

  saveStudent() {

    const formValue = this.studentForm.value;
    const absences = this.student?.absences ?? [];

    if (formValue.absenceStartDate && formValue.absenceDaysCount) {
      absences.push(
        new Absence(
          new Date(formValue.absenceStartDate),
          +formValue.absenceDaysCount
        )
      );
    }

    const studentToSave: Student = {
      ...formValue,
      grades: formValue.grades
        ? formValue.grades.split(',').map((g: string) => +g.trim())
        : [],
      absences
    };

    this.onSaveStudent.emit(studentToSave);
  }

}
