import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {Training, UpdateTrainingData} from "../../api/entities/training/training.types.ts";
import {trainingApi} from "../../api/entities/training/training.api.ts";

export const useUpdateTraining = () => {
    const queryClient = useQueryClient();

    return useMutation<
        Training,
        Error,
        {id: number, data: UpdateTrainingData}
    >({
        mutationFn: async ({id, data}) => {
            const {data: training} = await trainingApi.update(id, data);
            return training;
        },
        onSuccess: async (data) => {
            await queryClient.invalidateQueries({queryKey: ['trainer', data.trainer.id, 'trainings']});
        },
    })
}