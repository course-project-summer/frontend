import {type FC, useState} from "react";
import {useAuthStore, type UserType} from "../../store/authStore.ts";
import {Button, Form, Input, Radio, Select, Space, Typography} from "antd";
import type {CreateEmployeeData} from "../../api/entities/employee/employee.types.ts";
import {ReadOutlined, UserOutlined} from "@ant-design/icons";
import {useDepartments} from "../../hooks/department/useDepartments.ts";
import type {CreateTrainerData} from "../../api/entities/trainer/trainer.types.ts";

interface Props {
    onSuccess?: () => void
}

export const RegisterForm: FC<Props> = () => {
    const {register} = useAuthStore();
    const {data: departments} = useDepartments();

    const [form] = Form.useForm<(CreateEmployeeData | CreateTrainerData) & {userType: UserType}>();
    const [mode, setMode] = useState<UserType>('employee');
    const [loading, setLoading] = useState<boolean>(false)

    const handleOnFinish = async (values: (CreateEmployeeData | CreateTrainerData) & {userType: UserType}) => {
        try {
            const {userType, ...userData} = values;
            console.log(userData, userType)
            if (userType === 'employee') {
                await register(userData as CreateEmployeeData, userType)
            } else {
                await register(userData as CreateTrainerData, userType)
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Form form={form} layout={"vertical"} onFinish={handleOnFinish}
                  style={{display: 'flex', flexDirection: 'column', height: '450px'}}
            >
                <Form.Item label={'Тип профиля'} name={'userType'} initialValue={mode}>
                    <Radio.Group block optionType={'button'}
                                 onChange={(v) => setMode(v.target.value as UserType)}
                    >
                        <Radio value={'employee'}>
                            <Space>
                                <UserOutlined/>
                                <Typography.Text>{'Сотрудник'}</Typography.Text>
                            </Space>
                        </Radio>
                        <Radio value={'trainer'}>
                            <Space>
                                <ReadOutlined/>
                                <Typography.Text>{'Тренер'}</Typography.Text>
                            </Space>
                        </Radio>
                    </Radio.Group>
                </Form.Item>

                <div style={{overflowY: 'auto', flex: 1}}>
                    <Form.Item label={'Фамилия'} name={'surname'}
                               rules={[{required: true, message: 'Поле "Фамилия" обязательно к заполнению'}]}
                    >
                        <Input/>
                    </Form.Item>

                    <Form.Item label={'Имя'} name={'name'}
                        rules={[{required: true, message: 'Поле "Имя" обязательно к заполнению'}]}
                    >
                        <Input/>
                    </Form.Item>

                    <Form.Item label={'Отчество'} name={'patronymic'}>
                        <Input/>
                    </Form.Item>

                    <Form.Item label={'Номер телефона'} name={'phone'}
                        rules={[{required: true, message: 'Поле "Номер телефона" обязательно к заполнению'}]}
                    >
                        <Input maxLength={11}/>
                    </Form.Item>

                    <Form.Item label={'Почта'} name={'email'}
                        rules={[{required: true, message: 'Поле "Почта" обязательно к заполнению'}]}
                    >
                        <Input/>
                    </Form.Item>

                    {mode === 'employee' ? (
                        <>
                            <Form.Item label={'Адрес проживания'} name={'address'}
                                rules={[{required: true, message: 'Поле "Адрес проживания" обязательно к заполнению'}]}
                            >
                                <Input/>
                            </Form.Item>

                            <Form.Item label={'Рабочий отдел'} name={'departmentId'} initialValue={1}>
                                <Select
                                    options={departments?.map(dep => ({
                                        value: dep.id,
                                        label: dep.name
                                    }))}
                                />
                            </Form.Item>
                        </>
                    ) : (
                        <Form.Item label={'Квалификация'} name={'qualification'}
                            rules={[{required: true, message: 'Поле "Квалификация" обязательно к заполнению'}]}
                        >
                            <Input/>
                        </Form.Item>
                    )}

                    <Form.Item label={'Пароль'} name={'password'}
                               rules={[{required: true, message: 'Поле "Пароль" обязательно к заполнению'}]}
                    >
                        <Input.Password/>
                    </Form.Item>
                </div>


                <Form.Item style={{flexShrink: 0}}>
                    <Button type="primary" onClick={() => form.submit()} loading={loading} block>
                        Зарегистрироваться
                    </Button>
                </Form.Item>

                <Typography.Text type="secondary">
                    Уже есть аккаунт? Переключитесь на вкладку "Мой профиль"
                </Typography.Text>
            </Form>
        </>
)
}
