import {type FC} from "react";
import {useAuthStore} from "../../store/authStore.ts";
import {useTrainerApplications} from "../../hooks/trainer/useTrainerApplications.ts";
import {Col, Row, Space, Typography} from "antd";
import {ApplicationCard} from "../cards/ApplicationCard.tsx";
import {useTrainerCertificates} from "../../hooks/trainer/useTrainerCertificates.ts";

const {Title} = Typography;

export const ApplicationsPage: FC = () => {
    const user = useAuthStore(state => state.getTrainer());
    const {data: applications = []} = useTrainerApplications(user?.id);
    const {data: certificates = []} = useTrainerCertificates(user?.id);

    return (
        <Space orientation={'vertical'} style={{ width: "100%" }}>
            <Title level={2}>Заявки на мои тренинги</Title>

            <Row gutter={[24, 24]}>
                {applications
                    .filter(app => !certificates.find(cer =>
                        cer.employee.id === app.employee.id && cer.training.id === app.training.id)
                    )
                    .map((app) => (
                    <Col key={app.id} lg={6}>
                        <ApplicationCard application={app}/>
                    </Col>
                ))}
            </Row>
        </Space>
    )
}