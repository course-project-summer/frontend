import type {Application, CreateApplicationData} from "./appliction.types.ts";
import api from "../../client.ts";
import endpoints from "../../endpoints.ts";

export const applicationApi = {
    getAll: () => api.get<Application[]>(endpoints.application.list()),
    getById: (id: number) => api.get<Application>(endpoints.application.byId(id)),
    create: (data: CreateApplicationData) => api.post<Application>(endpoints.application.create(), data),
    reject: (id: number) => api.patch<Application>(endpoints.application.reject(id)),
    accept: (id: number) => api.patch<Application>(endpoints.application.accept(id)),
}