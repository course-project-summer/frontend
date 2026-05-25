import type {FC} from "react";
import {
    type CreateTrainingData,
    type Training, TrainingFormat, TrainingFormatNames,
    type UpdateTrainingData
} from "../../api/entities/training/training.types.ts";
import {Button, DatePicker, Drawer, Form, Input, InputNumber, message, Select, Space} from "antd";
import {useAuthStore} from "../../store/authStore.ts";
import dayjs from "dayjs";
import {Dayjs} from "dayjs";
import {useCreateTraining} from "../../hooks/training/useCreateTraining.ts";
import {useUpdateTraining} from "../../hooks/training/useUpdateTraining.ts";

interface Props {
    training?: Training;
    open: boolean;
    onClose: () => void;
}

interface FormData{
    name: string;
    datetime: Dayjs;
    location: string;
    capacity: number;
    format: TrainingFormat;
}

export const TrainingDrawer: FC<Props> = ({training, open, onClose}) => {
    const trainer = useAuthStore(state => state.getTrainer());
    const [form] = Form.useForm<FormData>();
    const initializeValues = training && {
        ...training,
        datetime: dayjs(training.datetime)
    } as FormData

    const createMutation = useCreateTraining();
    const updateMutation = useUpdateTraining();

    const onFinish = async (values: FormData) => {
        if (trainer) {
            if (!training) {
                const createData: CreateTrainingData = {
                    ...values,
                    trainerId: trainer.id,
                    datetime: values.datetime.toDate()
                }
                await createMutation.mutateAsync(createData, {
                    onSuccess: () => {
                        message.success('Тренинг успешно создан!');
                        onClose()
                    }
                })
            } else {
                const updateData: UpdateTrainingData = {
                    ...values,
                    trainerId: trainer.id,
                    datetime: values.datetime.toDate()
                }
                await updateMutation.mutateAsync({id: training.id, data: updateData}, {
                    onSuccess: () => {
                        message.success('Тренинг успешно обновлен!');
                        onClose()
                    }
                })
            }
        }
    }

    return (
        <Drawer
            title={!training ? 'Создание мероприятия' : 'Редактирование мероприятия'}
            destroyOnHidden
            open={open}
            onClose={onClose}
            extra={(
                <Button type={'primary'} onClick={() => form.submit()}>
                    {!training ? 'Создать' : 'Обновить'}
                </Button>
            )}
        >
            <Form
                form={form}
                onFinish={onFinish}
                layout={'vertical'}
                initialValues={initializeValues}
            >
                <Form.Item name={'name'} label={'Название тренинга'}
                    rules={[{required: true, message: 'Поле "Название тренинга" обязательно к заполнению'}]}
                >
                    <Input/>
                </Form.Item>

                <Form.Item name={'location'} label={'Место проведения тренинга'}
                    rules={[{required: true, message: 'Поле "Место проведения тренинга" обязательно к заполнению'}]}
                >
                    <Input/>
                </Form.Item>

                <Space>
                    <Form.Item name={'datetime'} label={'Дата проведения тренинга'}
                               rules={[{required: true, message: 'Поле "Дата проведения тренинга" обязательно к заполнению'}]}
                    >
                        <DatePicker style={{width: '100%'}}/>
                    </Form.Item>

                    <Form.Item name={'capacity'} label={'Количество доступных мест'}
                               rules={[{required: true, message: 'Поле "Количество доступных мест" обязательно к заполнению'}]}
                    >
                        <InputNumber min={1} max={100} style={{width: '100%'}}/>
                    </Form.Item>
                </Space>

                <Form.Item name={'format'} label={'Формат тренинга'} initialValue={1}>
                    <Select
                        options={[
                            {
                                value: TrainingFormat.faceToFace,
                                label: TrainingFormatNames[TrainingFormat.faceToFace]
                            },
                            {
                                value: TrainingFormat.correspondence,
                                label: TrainingFormatNames[TrainingFormat.correspondence]
                            },
                            {
                                value: TrainingFormat.mixed,
                                label: TrainingFormatNames[TrainingFormat.mixed]
                            }
                        ]}
                    />
                </Form.Item>
            </Form>
        </Drawer>
    )
}