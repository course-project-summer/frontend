import {useQuery} from "@tanstack/react-query";
import {trainingApi} from "../../api/entities/training/training.api.ts";

export const useTrainings = () => {
    return useQuery({
        queryKey: ['trainings'],
        queryFn: async () => {
            const {data} = await trainingApi.getAll();
            return data.map(training => ({...training, datetime: new Date(training.datetime)}));
        }
    })
}