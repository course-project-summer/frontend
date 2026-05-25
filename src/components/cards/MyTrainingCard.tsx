import {type Training, TrainingFormatNames} from "../../api/entities/training/training.types.ts";
import {type FC, useState} from "react";
import {Card, Space, Typography} from "antd";
import {
    CalendarOutlined,
    CompassOutlined,
    DeleteOutlined,
    EditOutlined,
    RestOutlined,
    TeamOutlined
} from "@ant-design/icons";
import {TrainingDrawer} from "../drawers/TrainingDrawer.tsx";
import {useDeleteTraining} from "../../hooks/training/useDeleteTraining.ts";

const {Text} = Typography;

export const MyTrainingCard: FC<{training: Training}> = ({training}) => {
    const [openDrawer, setOpenDrawer] = useState(false)

    const deleteMutation = useDeleteTraining()

    const onDelete = () => {
        deleteMutation.mutate(training.id)
    }

    return (
        <Card
            title={training.name}
            actions={[
                <EditOutlined onClick={() => setOpenDrawer(true)}/>,
                <DeleteOutlined onClick={() => onDelete()}/>
            ]}
        >
            <Card.Meta
                description={(
                    <Space orientation={'vertical'}>
                        <Space>
                            <CalendarOutlined/>
                            <Text>{`${training.datetime.toLocaleDateString('ru-RU')}`}</Text>
                        </Space>

                        <Space>
                            <CompassOutlined/>
                            <Text>{training.location}</Text>
                        </Space>

                        <Space>
                            <TeamOutlined/>
                            <Text>{`${training.capacity-training.availablePlaces}/${training.capacity}`}</Text>
                        </Space>

                        <Space>
                            <RestOutlined/>
                            <Text>{TrainingFormatNames[training.format]}</Text>
                        </Space>
                    </Space>
                )}
            />
            <TrainingDrawer training={training} open={openDrawer} onClose={() => setOpenDrawer(false)}/>
        </Card>
    )
}