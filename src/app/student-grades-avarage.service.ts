import { Injectable } from "@angular/core";
import { StudentService } from "./student.service";
import { Student } from "./models/student.model";

@Injectable()
export class StudentGradesAverageService { 

    constructor(private studentService: StudentService) { }

    students: Student[] = [];

    async loadStudents() {
        this.students = await this.studentService.Students;
    }

    calculateAverage(id: number): number {
        const student = this.students.find(s => s.id === id);
        if (!student || !student.grades) return 0;
        const sum = student.grades.reduce((acc, grade) => acc + grade, 0);
        return sum / student.grades.length;
    }
}