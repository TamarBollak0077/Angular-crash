export class Student {
    id: number;
    name: string;
    address: string;
    phone: string;
    isActive: boolean;
    departDate: Date | null = null;
    grades: string[];

    constructor(id: number, name: string, address: string, phone: string, isActive: boolean, grades: string[], departDate: Date | null = null) {
        this.id = id;
        this.name = name;
        this.address = address;
        this.phone = phone;
        this.isActive = isActive;
        this.departDate = departDate;
        this.grades = grades;
    }
}
