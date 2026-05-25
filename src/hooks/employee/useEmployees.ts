import { useQuery } from '@tanstack/react-query';
import {employeeApi} from "../../api/entities/employee/employee.api.ts";

export const useEmployees = () => {
    return useQuery({
        queryKey: ['employee'],
        queryFn: async () => {
            const { data } = await employeeApi.getAll();
            return data;
        },
        staleTime: 5 * 60 * 1000,
    });
};