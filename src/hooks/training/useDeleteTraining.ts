import {useMutation, useQueryClient} from "@tanstack/react-query";
import {trainingApi} from "../../api/entities/training/training.api.ts";
import {message} from "antd";

export const useDeleteTraining = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => trainingApi.delete(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({queryKey: ['trainings']})
            await queryClient.invalidateQueries({queryKey: ['trainer']})
            message.success('Тренинг успешно удален!')
        },
    })
}