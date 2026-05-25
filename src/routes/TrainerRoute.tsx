import type {ReactNode} from "react";
import {useAuthStore} from "../store/authStore.ts";
import {Empty, Typography} from "antd";

const {Text} = Typography;

export const TrainerRoute = ({ children }: { children: ReactNode }) => {
    const userType = useAuthStore((state) => state.userType);
    if (userType !== "trainer") {
        return (
            <Empty
                style={{
                    height: "90vh",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    alignItems: "center",
                }}
                description={<Text>У вас нет доступа к данному пути</Text>}
            />
        );
    }
    return <>{children}</>;
};