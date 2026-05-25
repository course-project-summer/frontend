import type {CreateTrainingData, Training, UpdateTrainingData} from "./training.types.ts";
import endpoints from "../../endpoints.ts";
import api from "../../client.ts";
import type {Application} from "../application/appliction.types.ts";

export const trainingApi = {
    getAll: () => api.get<Training[]>(endpoints.training.list()),
    getById: (id: number) => api.get<Training>(endpoints.training.byId(id)),
    create: (data: CreateTrainingData) => api.post<Training>(endpoints.training.create(), data),
    update: (id: number, data: UpdateTrainingData) => api.patch<Training>(endpoints.training.update(id), data),
    delete: (id: number) => api.delete(endpoints.training.delete(id)),
    applications: (id: number) => api.get<Application[]>(endpoints.training.applications(id)),
}