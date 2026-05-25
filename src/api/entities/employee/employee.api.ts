import api from "../../client.ts";
import type {CreateEmployeeData, Employee, UpdateEmployeeData} from "./employee.types.ts";
import endpoints from "../../endpoints.ts";

export const employeeApi = {
    getAll: () => api.get<Employee[]>(endpoints.employee.list()),
    getById: (id: number) => api.get<Employee>(endpoints.employee.byId(id)),
    create: (data: CreateEmployeeData) =>
        api.post<Employee>(endpoints.employee.create(), data),
    update: (id: number, data: UpdateEmployeeData) =>
        api.patch<Employee>(endpoints.employee.update(id), data),
    delete: (id: number) => api.delete(endpoints.employee.byId(id)),
}