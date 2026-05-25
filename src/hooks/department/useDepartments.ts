import {useQuery} from "@tanstack/react-query";
import {departmentApi} from "../../api/entities/department/department.api.ts";

export const useDepartments = () => {
    return useQuery({
        queryKey: ['departments'],
        queryFn: async () => {
            const { data } = await departmentApi.getAll();
            return data;
        },
        staleTime: 5 * 60 * 1000,
    })
}