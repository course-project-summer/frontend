import type { Employee } from "../employee/employee.types.ts";
import type {Training} from "../training/training.types.ts";

export interface Certificate {
    id: number;
    training: Training;
    employee: Employee;
    issuanceDate: Date;
}

export type CreateCertificateData = Omit<Certificate, 'id' | 'training' | 'employee'> & {
    trainingId: number;
    employeeId: number;
}
