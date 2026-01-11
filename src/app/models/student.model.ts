import { Absence } from './absence.model';
import { AcademicYear } from './academic-year.enum';

export class Student {
    id: number;
    name: string;
    address: string;
    phone: string;
    isActive: boolean;
    departDate: Date | null = null;
    grades: number[];
    academicYear?: AcademicYear;
    program?: string[];
    absences: Absence[] = []

    constructor(id: number, name: string, address: string, phone: string, isActive: boolean, grades: number[], departDate: Date | null = null, academicYear?: AcademicYear, Program?: string[], absences?: Absence[]) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.phone = phone;
        this.isActive = isActive;
        this.departDate = departDate;
        this.grades = grades;
        this.academicYear = academicYear;
        this.program = Program;
        this.absences = absences ?? [];
    }
}
