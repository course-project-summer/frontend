import type { Trainer } from "../trainer/trainer.types";

export const TrainingFormat = {
    faceToFace: 1,
    correspondence: 2,
    mixed: 3
}

export type TrainingFormat = (typeof TrainingFormat)[keyof typeof TrainingFormat];

export const TrainingFormatNames = {
    [TrainingFormat.faceToFace]: 'Очный формат',
    [TrainingFormat.correspondence]: 'Заочный формат',
    [TrainingFormat.mixed]: 'Смешанный формат',
}

export interface Training {
    id: number;
    trainer: Trainer;
    name: string;
    datetime: Date;
    location: string;
    capacity: number;
    availablePlaces: number;
    format: TrainingFormat;
}

export type CreateTrainingData = Omit<Training, 'id' | 'trainer' | 'availablePlaces'> & {
    trainerId: number;
}

export type UpdateTrainingData = Partial<CreateTrainingData>