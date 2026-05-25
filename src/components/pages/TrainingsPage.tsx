import type {FC} from "react";
import {useTrainings} from "../../hooks/training/useTrainings.ts";
import {Col, Row, Space, Spin, Typography} from "antd";
import {TrainingCard} from "../cards/TrainingCard.tsx";

const {Title} = Typography;

export const TrainingsPage: FC = () => {
    const {data: trainings, isLoading} = useTrainings();

    return (
        <Space orientation={'vertical'} style={{ width: "100%" }}>
            <Title level={2}>Все тренинги</Title>

            {isLoading ? (
                <Spin size={'large'} style={{width: '100%', height: '100%'}}/>
            ) : (
                <Row gutter={[24, 24]}>
                    {trainings?.map((training) => (
                        <Col key={training.id} lg={6}>
                            <TrainingCard training={training} />
                        </Col>
                    ))}
                </Row>
            )}

        </Space>
    )
}