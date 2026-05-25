import {Avatar, Button, Dropdown, Flex, Layout, Menu, type MenuProps, Space, Typography} from "antd";
import styles from './App.module.css'
import mainLogo from './assets/MainLogo.png'
import { useState} from "react";
import {type EmployeeUser, useAuthStore} from "./store/authStore.ts";
import {DownOutlined, LoginOutlined, ReadOutlined, UserOutlined} from "@ant-design/icons";
import {AuthModal} from "./components/modals/AuthModal.tsx";
import {Link, useLocation, useNavigate} from 'react-router-dom'
import {Outlet} from "react-router";

const {Header, Content} = Layout
const {Text} = Typography;
type MenuItem = Required<MenuProps>['items'][number]

function App() {
    const location = useLocation();
    const {user, logout, userType} = useAuthStore()
    const [authVisible, setAuthVisible] = useState<boolean>(!user);
    const navigate = useNavigate();

    const profileMenuItems: MenuItem[] = [
        ...(userType === 'employee' ? [

        ] : [
            {
                key: 'applications',
                label: 'Заявки',
                onClick: () => navigate('/applications')
            },
            {
                key: 'myTrainings',
                label: 'Мои тренинги',
                onClick: () => navigate('/myTrainings'),
            }
        ]),
        {type: 'divider'},
        {
            key: 'logout',
            label: 'Выйти',
            icon: <LoginOutlined/>,
            danger: true,
            onClick: () => {
                logout();
                setAuthVisible(true);
            }
        }
    ]

    const getSelectedKeys = () => {
        const path = location.pathname;
        if (path.endsWith('/trainings')) return ['trainings'];
        return [];
    };

    return (
        <Layout style={{display: 'flex', flexDirection: 'column', minHeight: '100vh'}}>
            <Header className={styles.header}>
                <Link to={'/'} style={{height: '100%'}}><img src={mainLogo} style={{height: '64px'}} alt='logo'/></Link>
                <Menu
                    theme={'dark'}
                    mode={'horizontal'}
                    items={[
                        {
                            key: 'trainings',
                            label: <Link to={'/trainings'}>Тренинги</Link>,
                            icon: <ReadOutlined/>,
                            style: {
                                fontWeight: 'bold',
                            }
                        }
                    ]}
                    selectedKeys={getSelectedKeys()}
                />
                {
                    user ? (
                        <Dropdown
                            menu={{items: profileMenuItems}}
                            trigger={['hover', 'click']}
                            placement="bottomRight"

                        >
                            <Space
                                style={{
                                    cursor: 'pointer',
                                    backgroundColor: '#e7ac52',
                                    padding: '0 10px',
                                    height: '50px',
                                    borderRadius: 10,
                                    gap: '15px'
                                }}
                            >
                                <Avatar icon={<UserOutlined />} />
                                <Flex vertical style={{gap: '2px', textAlign: 'end'}}>
                                    <Text style={{fontWeight: 'bold'}}>{`${user.surname} ${user.name}`}</Text>
                                    <Text>{userType === 'employee' ? (
                                        (user as EmployeeUser).headOf ? 'Руководитель отдела' : 'Сотрудник'
                                    ) : 'Тренер'}</Text>
                                </Flex>
                                <DownOutlined/>
                            </Space>
                        </Dropdown>
                    ) : (
                        <>
                            <Button
                                icon={<LoginOutlined/>}
                                onClick={() => setAuthVisible(true)}
                            >
                                Войти
                            </Button>
                            <AuthModal visible={authVisible} setVisible={setAuthVisible} />
                        </>
                    )
                }
            </Header>
            <Content style={{ padding: '0 65px', margin: '0 auto 50px', flex: 1, minWidth: '90%' }}>
                <Outlet/>
            </Content>
        </Layout>
    )
}

export default App
