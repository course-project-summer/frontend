import type {Certificate, CreateCertificateData} from "./certificate.types";
import api from "../../client.ts";
import endpoints from "../../endpoints.ts";

export const certificateApi = {
    create: (data: CreateCertificateData) => api.post<Certificate>(endpoints.certificate.create(), data),
    getByEmployeeAndTraining: (employeeId: number, trainingId: number) =>
        api.post<Certificate>(endpoints.certificate.byEmployeeAndTraining(employeeId, trainingId))
}