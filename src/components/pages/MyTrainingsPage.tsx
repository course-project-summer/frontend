import {type FC, useState} from "react";
import {useAuthStore} from "../../store/authStore.ts";
import {Button, Col, Flex, Row, Space, Typography} from "antd";
import {PlusOutlined} from "@ant-design/icons";
import {useTrainerTrainings} from "../../hooks/trainer/useTrainerTrainings.ts";
import {MyTrainingCard} from "../cards/MyTrainingCard.tsx";
import {TrainingDrawer} from "../drawers/TrainingDrawer.tsx";

const {Title} = Typography;

export const MyTrainingsPage: FC = () => {
    const user = useAuthStore(state => state.getTrainer());
    const {data: trainings = []} = useTrainerTrainings(user?.id);
    const [drawerOpen, setDrawerOpen] = useState(false)

    return (
        <Space orientation={'vertical'} style={{width: '100%'}}>
            <Flex justify={'space-between'} align={'center'}>
                <Title level={2}>Заявки на мои тренинги</Title>
                <Button type={'primary'} onClick={() => setDrawerOpen(true)}>
                    <Space>
                        <PlusOutlined/>
                        Добавить тренинг
                    </Space>
                </Button>
                <TrainingDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)}/>
            </Flex>

            <Row gutter={[24, 24]}>
                {trainings.map((training) => (
                    <Col key={training.id} lg={6}>
                        <MyTrainingCard training={training}/>
                    </Col>
                ))}
            </Row>
        </Space>
    )
}