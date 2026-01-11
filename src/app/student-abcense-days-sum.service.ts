import { Injectable } from "@angular/core";
import { Student } from "./models/student.model";
import { StudentService } from "./student.service";

@Injectable({ providedIn: 'root' })
export class StudentAbsenceDaysSumService {
    private students: Student[] = [];

    constructor(private studentService: StudentService) { }

    // טען את הסטודנטים פעם אחת
    async loadStudents() {
        this.students = await this.studentService.Students;
    }

    getTotalAbsences(studentId: number): number {
        const student = this.students.find(s => s.id === studentId);
        if (!student || !student.absences) return 0;
        return student.absences.reduce((acc, absence) => acc + absence.daysCount, 0);
    }

    
}
