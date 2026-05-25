import {type FC, useState} from "react";
import {type Training, TrainingFormatNames} from "../../api/entities/training/training.types.ts";
import {Button, Card, Checkbox, Drawer, Form, Space, Typography} from "antd";
import {CalendarOutlined, CompassOutlined, ReadOutlined, TeamOutlined, UserOutlined} from "@ant-design/icons";
import { useAuthStore} from "../../store/authStore.ts";
import {useDepartmentEmployees} from "../../hooks/department/useDepartmentEmployees.ts";
import {useTrainingApplications} from "../../hooks/training/useTrainingApplications.ts";
import {
    ApplicationStatus,
    ApplicationStatusName,
    type CreateApplicationData
} from "../../api/entities/application/appliction.types.ts";
import {useCreateApplication} from "../../hooks/application/useCreateApplication.ts";

const {Text} = Typography;

interface Props {
    training: Training
}

export const TrainingCard: FC<Props> = ({training}) => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const user = useAuthStore(state => state.getEmployee());
    const {
        id: trainingId,
        name,
        trainer: {id: trainerId, name: trainerName, surname: trainerSurname},
        location,
        datetime,
        capacity,
        availablePlaces,
        format
    } = training;
    const {data: departmentEmployees = [], isLoading} = useDepartmentEmployees(user?.headOf?.id)
    const {data: trainingApplications = []} = useTrainingApplications(training.id, {
        enabled: drawerOpen
    })
    const [form] = Form.useForm()
    const createApplication = useCreateApplication();

    const onFinish = async (values: {employeeIds: number[]}) => {
        const payload: CreateApplicationData[] = values.employeeIds.map(employeeId => ({
            managerId: user?.id,
            employeeId,
            trainingId,
            trainerId,
            status: ApplicationStatus.underConsideration,
            submissionDate: new Date(),
        } as CreateApplicationData))

        setIsSubmitting(true)
        try {
            await Promise.all(payload.map(p => createApplication.mutateAsync(p)));
            form.resetFields();
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <Card
            hoverable
            title={name || 'Без названия'}
            actions={user?.headOf && [
                <Button
                    type={'primary'}
                    style={{width: '85%'}}
                    disabled={!(training.availablePlaces >= 1)}
                    onClick={() => setDrawerOpen(true)}
                >
                    Подать заявки
                </Button>
            ]}
        >
            <Card.Meta
                description={(
                    <Space orientation={'vertical'}>
                        <Space>
                            <UserOutlined/>
                            <Text>{`${trainerSurname} ${trainerName}`}</Text>
                        </Space>

                        <Space>
                            <CompassOutlined/>
                            <Text>{location}</Text>
                        </Space>

                        <Space>
                            <CalendarOutlined/>
                            <Text>{`${datetime.getDate()}.${datetime.getMonth()}.${datetime.getFullYear()}`}</Text>
                        </Space>

                        <Space>
                            <ReadOutlined/>
                            <Text>{`${TrainingFormatNames[format]} формат`}</Text>
                        </Space>

                        <Space>
                            <TeamOutlined/>
                            <Text>{`${capacity - availablePlaces}/${capacity}`}</Text>
                        </Space>
                    </Space>
                )}

            />
            <Drawer
                title={<Text>Выберите сотрудников вашего отдела на которых хотите подать заявки</Text>}
                open={drawerOpen}
                onClose={() => setDrawerOpen(false)}
                loading={isLoading}
                size={500}
                destroyOnHidden
                extra={(
                    <Button
                        type={'primary'}
                        onClick={() => form.submit()}
                        loading={isSubmitting}
                    >Отправить</Button>
                )}
            >
                <Form form={form} layout={'vertical'} onFinish={onFinish}>

                    <Form.Item name={'employeeIds'} layout={'vertical'}>
                        <Checkbox.Group
                            style={{display: 'flex', flexDirection: 'column', gap: '8px'}}
                            options={departmentEmployees.map(emp => {
                                const found = trainingApplications.find(({ employee }) => employee.id === emp.id);
                                const status = found ? ` (${ApplicationStatusName[found.status ?? found]})` : '';
                                return {
                                    disabled: trainingApplications.some(({ employee }) => employee.id === emp.id),
                                    value: emp.id,
                                    label: `${emp.surname} ${emp.name}${status}`,
                                }
                            })}
                        />
                    </Form.Item>
                </Form>
            </Drawer>
        </Card>
    )
}