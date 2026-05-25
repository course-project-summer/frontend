import {useMutation, useQueryClient} from "@tanstack/react-query";
import type {Certificate, CreateCertificateData} from "../../api/entities/certificate/certificate.types.ts";
import {certificateApi} from "../../api/entities/certificate/certificate.api.ts";

export const useCreateCertificate = () => {
    const queryClient = useQueryClient();

    return useMutation<Certificate, Error, CreateCertificateData>({
        mutationFn: async (data) => {
            const {data: certificate} = await certificateApi.create(data);
            return certificate;
        },
        onSuccess: async ({employee, training}) => {
            await queryClient.invalidateQueries({queryKey: ['employee', employee.id, 'certificates']});
            await queryClient.invalidateQueries({queryKey: ['trainer', training.trainer.id, 'certificates']});
        }
    })
}