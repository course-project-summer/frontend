export interface Trainer {
    id: number;
    name: string;
    surname: string;
    patronymic?: string;
    phone: string;
    email: string;
    startWorkingDate: Date;
    qualification: string;
}

export type CreateTrainerData = Omit<Trainer, 'id' | 'startWorkingDate'>

export type UpdateTrainerData = Partial<CreateTrainerData>