import {type FC, useState} from "react";
import {Modal, notification, Tabs, type TabsProps} from 'antd'
import {LoginForm} from "../forms/LoginForm.tsx";
import {RegisterForm} from "../forms/RegisterForm.tsx";

interface AuthModalProps {
    visible: boolean;
    setVisible: (visible: boolean) => void;
}

export const AuthModal: FC<AuthModalProps> = ({visible, setVisible}) => {
    const [mode, setMode] = useState<'login' | 'register'>('login')

    const handleLoginSuccess = () => {
        notification.success({
            title: "Успешный вход",
            description: "Добро пожаловать!",
            placement: "bottomRight",
        })
    }

    const tabsItems: TabsProps['items'] = [
        {
            label: 'Мой профиль',
            key: 'login',
            children: <LoginForm onSuccess={handleLoginSuccess} />
        },
        {
            label: 'Создать профиль',
            key: 'register',
            children: <RegisterForm />
        }
    ]

    return (
        <Modal
            title={mode === 'login' ? 'Авторизация' : 'Регистрация'}
            open={visible}
            onCancel={() => setVisible(false)}
            footer={null}
            destroyOnHidden
        >
            <Tabs
                type={'card'}
                centered
                onChange={(v) => setMode(v as ('login' | 'register'))}
                items={tabsItems}
            />
        </Modal>
    )
}