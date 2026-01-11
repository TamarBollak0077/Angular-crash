import { Student } from "./models/student.model";
import { Injectable } from "@angular/core";
import { AcademicYear } from "./models/academic-year.enum";


@Injectable()
export class StudentService {

    students: Student[] = [
        new Student(1, 'Alice Johnson', '123 Maple St', '555-1234', true, [90, 85, 98], null, AcademicYear.First, ['Computer Science']),
        new Student(2, 'Bob Smith', '456 Oak St', '555-5678', false, [75, 70, 72], new Date('2023-05-15'), AcademicYear.Second, ['Software Engineering']),
        new Student(3, 'Charlie Brown', '789 Pine St', '555-8765', true, [95, 98, 97], null, AcademicYear.Third, ['Information Technology']),
        new Student(4, 'Diana Prince', '321 Elm St', '555-4321', true, [80, 82, 78], null, AcademicYear.First, ['Computer Science']),
    ];

    // public get Students(): Student[] {
    //     return this.students;
    // }

    public get Students(): Promise<Student[]> {
        return new Promise(resolve => {
            setTimeout(() => resolve(this.students), 3000);
        });
    }
    getStudentById(id: number): Promise<Student | undefined> {
        return new Promise(resolve => {
            setTimeout(() => resolve(this.students.find(s => s.id === id)), 1000);
        });
    }
}
