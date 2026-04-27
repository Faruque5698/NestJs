import { Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class StudentService {
  private students = [
    { id: 1, name: 'Ashad', age: 23 },
    { id: 2, name: 'Rahim', age: 25 },
    { id: 3, name: 'Karim', age: 22 },
    { id: 4, name: 'Sakib', age: 24 },
    { id: 5, name: 'Tamim', age: 26 },
    { id: 6, name: 'Nayeem', age: 21 },
    { id: 7, name: 'Fahim', age: 23 },
    { id: 8, name: 'Jahid', age: 27 },
    { id: 9, name: 'Rasel', age: 24 },
    { id: 10, name: 'Imran', age: 22 },
  ];

  getAllStudents() {
    return this.students;
  }

  getStudentById(id: number) {
    const student = this.students.find((s) => s.id === id);
    if (!student) throw new NotFoundException('Data Not Found');
    return student;
  }

  createStudent(data: { name: string; age: number }) {
    const newStudent = {
      id: Date.now(),
      ...data, // ✅ fixed spread operator
    };
    this.students.push(newStudent);
    return newStudent;
  }

  updateStudent(id: number, data: { name: string; age: number }) {
    const index = this.students.findIndex((s) => s.id === id);

    if (index === -1) throw new NotFoundException('Data not found'); // ✅ fixed typo

    this.students[index] = {
      id,
      ...data, // ✅ fixed spread
    };

    return this.students[index];
  }

  patchStudent(id: number, data: Partial<{ name: string; age: number }>) {
    const student = this.getStudentById(id); // reuse existing method
    Object.assign(student, data);
    return student;
  }

  deleteStudent(id: number) {
    const index = this.students.findIndex((s) => s.id === id);

    if (index === -1) throw new NotFoundException('Data not found'); // ✅ fixed typo

    const deleted = this.students.splice(index, 1); // ✅ fixed property + splice usage

    return {
      message: 'Student deleted successfully',
      student: deleted[0],
    };
  }
}
