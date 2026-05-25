import {useQuery} from "@tanstack/react-query";
import {trainerApi} from "../../api/entities/trainer/trainer.api.ts";

export const useTrainerCertificates = (trainerId?: number) => {
    return useQuery({
        queryKey: ['trainer', trainerId, 'certificates'],
        queryFn: async () => {
            const {data} = await trainerApi.certificates(trainerId!);
            return data;
        },
        enabled: !!trainerId,
        staleTime: 5 * 60 * 1000
    })
}