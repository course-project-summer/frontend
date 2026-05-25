import {type FC, useState} from "react";
import {useAuthStore, type UserType} from "../../store/authStore.ts";
import {Button, Form, Input, Radio, Space, Typography} from "antd";
import {ReadOutlined, UserOutlined} from "@ant-design/icons";

const {Item: FormItem} = Form;
const {Password: PasswordInput} = Input;

interface LoginFormValues {
    email: string;
    password: string;
    userType: UserType;
}

interface Props {
    onSuccess?: () => void;
}

export const LoginForm: FC<Props> = ({onSuccess}) => {
    const {login} = useAuthStore();
    const [form] = Form.useForm<LoginFormValues>();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values: LoginFormValues) => {
        try {
            setLoading(true)
            await login(values.email, values.password, values.userType)
            onSuccess?.()
        } finally {
            setLoading(false)
        }
    }

    return (
        <Form form={form} layout={'vertical'} onFinish={onFinish}>
            <FormItem
                label='Email'
                name='email'
                rules={[{required: true, message: 'Email обязателен!'}]}
            >
                <Input autoFocus />
            </FormItem>
            <FormItem
                label={'Пароль'}
                name={'password'}
                rules={[{required: true, message: 'Пароль обязателен!'}]}
            >
                <PasswordInput/>
            </FormItem>
            <FormItem name={'userType'} initialValue={'employee'}>
                <Radio.Group block optionType={'button'} >
                    <Radio value={'employee'}>
                        <Space>
                            <UserOutlined/>
                            <Typography.Text>{'Я сотрудник'}</Typography.Text>
                        </Space>
                    </Radio>

                    <Radio value={'trainer'}>
                        <Space>
                            <ReadOutlined/>
                            <Typography.Text>{'Я тренер'}</Typography.Text>
                        </Space>
                    </Radio>
                </Radio.Group>
            </FormItem>

            <FormItem>
                <Button
                    type="primary"
                    htmlType="submit"
                    loading={loading}
                    block
                    size="large"
                >
                    Войти
                </Button>
            </FormItem>

            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
                Нет аккаунта? Перейдите на вкладку «Создать профиль»
            </Typography.Text>
        </Form>
    )
}