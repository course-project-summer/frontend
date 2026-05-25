import type {Employee} from "../employee/employee.types.ts";
import type {Training} from "../training/training.types.ts";
import type {Trainer} from "../trainer/trainer.types.ts";

export const ApplicationStatus = {
    reject: 0,
    accept: 1,
    underConsideration: 2
}

export type ApplicationStatus = (typeof ApplicationStatus)[keyof typeof ApplicationStatus];

export const ApplicationStatusName = {
    [ApplicationStatus.reject]: 'Отклонена',
    [ApplicationStatus.underConsideration]: 'В рассмотрении',
    [ApplicationStatus.accept]: 'Одобрена'
}

export interface Application {
    id: number;
    manager: Employee;
    employee: Employee;
    training: Training;
    trainer: Trainer;
    status: ApplicationStatus;
    submissionDate: Date;
    approvalDate: Date
}

export type CreateApplicationData = Omit<Application, 'id' | 'manager' | 'employee' | 'training' | 'trainer'> & {
    managerId: number;
    employeeId: number;
    trainingId: number;
    trainerId: number;
}