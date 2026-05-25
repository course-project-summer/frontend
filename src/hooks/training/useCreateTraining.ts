import {useMutation, useQueryClient} from "@tanstack/react-query";
import {trainingApi} from "../../api/entities/training/training.api.ts";
import type {CreateTrainingData} from "../../api/entities/training/training.types.ts";

export const useCreateTraining = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (data: CreateTrainingData) => {
            const {data: training} = await trainingApi.create(data);
            return training;
        },
        onSuccess: async (data) => {
            await queryClient.invalidateQueries({queryKey: ['trainer', data.trainer.id, 'trainings']});
        }
    })
}