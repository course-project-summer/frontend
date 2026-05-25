import {useQuery} from "@tanstack/react-query";
import {certificateApi} from "../../api/entities/certificate/certificate.api.ts";

export const useCertificate = (employeeId: number, trainingId: number) => {
    return useQuery({
        queryKey: ['certificate', 'employee', employeeId, 'training', trainingId],
        queryFn: async () => {
            const {data: certificate} = await certificateApi.getByEmployeeAndTraining(employeeId, trainingId);
            return certificate;
        },
        staleTime: 5 * 60 * 1000,
        enabled: !!employeeId && !!trainingId
    })
}