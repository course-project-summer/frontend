import api from "../../client.ts";
import type {CreateDepartmentData, Department, UpdateDepartmentData} from "./department.types.ts";
import endpoints from "../../endpoints.ts";
import type {Employee} from "../employee/employee.types.ts";

const BASE = '/departments';

export const departmentApi = {
    getAll: () => api.get<Department[]>(BASE),
    getById: (id: number) => api.get<Department>(`${BASE}/${id}`),
    create: (data: CreateDepartmentData) =>
        api.post<Department>(BASE, data),
    update: (id: number, data: UpdateDepartmentData) =>
        api.patch<Department>(`/${BASE}/${id}`, data),
    delete: (id: number) => api.delete(`${BASE}/${id}`),
    employees: (id: number) => api.get<Employee[]>(endpoints.department.employees(id)),
}