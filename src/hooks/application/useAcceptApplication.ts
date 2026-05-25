import {useMutation, useQueryClient} from "@tanstack/react-query";
import {applicationApi} from "../../api/entities/application/application.api.ts";

export const useAcceptApplication = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (applicationId: number) => {
            const {data} = await applicationApi.accept(applicationId);
            return data;
        },
        onSuccess: async ({training, trainer}) => {
            await queryClient.invalidateQueries({queryKey: ['training', training.id, 'applications']});
            await queryClient.invalidateQueries({queryKey: ['trainer', trainer.id, 'applications']});
        }
    })
}