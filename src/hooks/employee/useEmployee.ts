import {useQuery} from "@tanstack/react-query";
import { employeeApi } from "../../api/entities/employee/employee.api";

export const useEmployee = (id: number) => {
    return useQuery({
        queryKey: ['employee', id],
        queryFn: async () => {
            const { data } = await employeeApi.getById(id);
            return data;
        },
        enabled: !!id,
    })
}