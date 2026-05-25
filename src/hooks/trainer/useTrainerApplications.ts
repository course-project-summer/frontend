import {useQuery} from "@tanstack/react-query";
import {trainerApi} from "../../api/entities/trainer/trainer.api.ts";
import type {Application} from "../../api/entities/application/appliction.types.ts";

export const useTrainerApplications = (trainerId?: number) => {
    return useQuery({
        queryKey: ['trainer', trainerId, 'applications'],
        queryFn: async () => {
            const {data} = await trainerApi.applications(trainerId!);
            return data.map(app => ({
                ...app,
                training: {...app.training, datetime: new Date(app.training.datetime)},
                approvalDate: new Date(app.approvalDate),
                submissionDate: new Date(app.approvalDate),
            } as Application));
        },
        staleTime: 5 * 60 * 1000,
        enabled: !!trainerId
    })
}