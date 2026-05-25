import {type FC} from "react";
import {type Application, ApplicationStatus} from "../../api/entities/application/appliction.types";
import {Button, Card, Flex, notification, Space, Typography} from "antd";
import {CalendarOutlined, ReadOutlined, UserOutlined} from "@ant-design/icons";
import {useRejectApplication} from "../../hooks/application/useRejectApplication.ts";
import {useAcceptApplication} from "../../hooks/application/useAcceptApplication.ts";
import {useCreateCertificate} from "../../hooks/certificate/useCreateCertificate.ts";
import type {CreateCertificateData} from "../../api/entities/certificate/certificate.types.ts";

const {Text} = Typography;

interface Props {
    application: Application;
}

export const ApplicationCard: FC<Props> = ({application}) => {
    const rejectMutation = useRejectApplication();
    const acceptMutation = useAcceptApplication();
    const createCertificateMutation = useCreateCertificate();

    const reject = () => {
        try {
            rejectMutation.mutate(application.id);
            notification.success({
                title: 'Заявка успешно отклонена',
                placement: 'bottomRight',
                showProgress: true,
                duration: 3
            })
        } catch (err) {
            console.log(err);
        }
    }

    const accept = () => {
        try {
            acceptMutation.mutate(application.id);
            notification.success({
                title: 'Заявка успешно одобрена',
                placement: 'bottomRight',
                showProgress: true,
                duration: 3
            })
        } catch (err) {
            console.log(err);
        }
    }

    const createCertificate = async () => {
        try {
            const certificateData: CreateCertificateData = {
                trainingId: application.training.id,
                employeeId: application.employee.id,
                issuanceDate: new Date()
            }
            await createCertificateMutation.mutateAsync(certificateData, {
                onSuccess: () => {
                    notification.success({
                        title: 'Сертификат успешно создан!',
                        placement: 'bottomRight',
                        showProgress: true,
                        duration: 3
                    })
                }
            })
        } catch (err) {
            console.log(err)
        }
    }


    return (
        <Card
            title={`${application.employee.surname} ${application.employee.name}`}
            actions={application.status === ApplicationStatus.underConsideration ?  [
                <Button
                    danger
                    onClick={() => reject()}
                >
                    Отклонить
                </Button>,
                <Button
                    type={'primary'}
                    onClick={() => accept()}
                >
                    Принять
                </Button>
            ] : new Date(application.training.datetime) < new Date() ? [
                <Button
                    type={'primary'}
                    onClick={() => createCertificate()}
                >
                    Выдать сертификат
                </Button>
            ] : undefined}
        >
            <Card.Meta
                styles={{
                    description: {
                        height: '125px',
                    }
                }}
                description={(
                    <Flex orientation={'vertical'} style={{height: '100%', gap: '5px'}} justify={'center'}>
                        <Space>
                            <UserOutlined/>
                            <Text>{`${application.manager.surname} ${application.manager.name} (${application.manager.headOf?.name})`}</Text>
                        </Space>

                        <Space>
                            <ReadOutlined/>
                            <Text>{application.training.name}</Text>
                        </Space>

                        <Space>
                            <CalendarOutlined/>
                            <Text>{application.training.datetime.toLocaleDateString('ru-RU')}</Text>
                        </Space>
                    </Flex>
                )}
            />
        </Card>
    )
}