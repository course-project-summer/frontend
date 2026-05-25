import {useQuery} from "@tanstack/react-query";
import {departmentApi} from "../../api/entities/department/department.api.ts";

export const useDepartmentEmployees = (departmentId?: number) => {
    return useQuery({
        queryKey: ['department', departmentId, 'employees'],
        queryFn: async () => {
            const {data} = await departmentApi.employees(departmentId!);
            return data;
        },
        enabled: !!departmentId
    })
}