import {useQuery} from "@tanstack/react-query";
import {trainerApi} from "../../api/entities/trainer/trainer.api.ts";
import type {Training} from "../../api/entities/training/training.types.ts";

export const useTrainerTrainings = (trainerId?: number) => {
    return useQuery({
        queryKey: ['trainer', trainerId, 'trainings'],
        queryFn: async () => {
            const {data} = await trainerApi.trainings(trainerId!);
            return data.map(t => ({...t, datetime: new Date(t.datetime)} as Training));
        },
        enabled: !!trainerId,
        staleTime: 5 * 60 * 1000
    })
}