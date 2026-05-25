import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {Application, CreateApplicationData} from "../../api/entities/application/appliction.types.ts";
import {applicationApi} from "../../api/entities/application/application.api.ts";

export const useCreateApplication = () => {
    const queryClient = useQueryClient();

    return useMutation<Application, Error, CreateApplicationData>({
        mutationFn: async (data: CreateApplicationData) => {
            const {data: application} = await applicationApi.create(data);
            return application;
        },
        onSuccess: async ({training, trainer}) => {
            await queryClient.invalidateQueries({ queryKey: ['training', training.id, 'applications'] });
            await queryClient.invalidateQueries({ queryKey: ['trainer', trainer.id, 'applications'] });
        }
    })
}