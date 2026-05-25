import {useQuery} from "@tanstack/react-query";
import {trainingApi} from "../../api/entities/training/training.api.ts";

export const useTrainingApplications = (trainingId?: number, options?: { enabled?: boolean }) => {
    return useQuery({
        queryKey: ['training', trainingId, 'applications'],
        queryFn: async () => {
            const {data} = await trainingApi.applications(trainingId!);
            return data;
        },
        enabled: !!trainingId && options?.enabled !== false,
        staleTime: 5 * 60 * 1000,
    })
}