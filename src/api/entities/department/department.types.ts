import type {Employee} from "../employee/employee.types.ts";

export interface Department {
    id: number;
    name: string;
    head?: Employee;
}

export type CreateDepartmentData = Omit<Department, 'id' | 'head'>

export type UpdateDepartmentData = Partial<CreateDepartmentData>