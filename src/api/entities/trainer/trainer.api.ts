import api from "../../client.ts";
import type {Application} from "../application/appliction.types.ts";
import endpoints from "../../endpoints.ts";
import type {Training} from "../training/training.types.ts";
import type {Certificate} from "../certificate/certificate.types.ts";

export const trainerApi = {
    applications: (trainerId: number) => api.get<Application[]>(endpoints.trainer.applications(trainerId)),
    trainings: (trainerId: number) => api.get<Training[]>(endpoints.trainer.trainings(trainerId)),
    certificates: (trainerId: number) => api.get<Certificate[]>(endpoints.trainer.certificates(trainerId)),
}