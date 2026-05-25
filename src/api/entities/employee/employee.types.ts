import type {Department} from "../department/department.types.ts";

export interface Employee {
    id: number;
    name: string;
    surname: string;
    patronymic?: string;
    phone: string;
    email: string;
    address: string;
    department: Department;
    headOf?: Department;
}

export type CreateEmployeeData = Omit<Employee, 'id' | 'department' | 'headOf'> & {
    departmentId: number;
    password: string;
}

export type UpdateEmployeeData = Partial<CreateEmployeeData>;