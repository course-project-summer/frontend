import { createBrowserRouter } from "react-router-dom";
import App from "./App.tsx";
import { TrainingsPage } from "./components/pages/TrainingsPage.tsx";
import { ApplicationsPage } from "./components/pages/ApplicationsPage.tsx";
import { MyTrainingsPage } from "./components/pages/MyTrainingsPage.tsx";
import { Empty, Typography } from "antd";
import {TrainerRoute} from "./routes/TrainerRoute.tsx";

const { Text } = Typography;

export const router = createBrowserRouter(
    [
        {
            path: "/",
            element: <App />,
            children: [
                {
                    index: true,
                    element: (
                        <Empty
                            style={{
                                height: "90vh",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                            description={<Text>На данной странице пока пусто</Text>}
                        />
                    ),
                },
                {
                    path: "trainings",
                    element: <TrainingsPage />,
                },
                {
                    path: "applications",
                    element: (
                        <TrainerRoute>
                            <ApplicationsPage />
                        </TrainerRoute>
                    ),
                },
                {
                    path: "myTrainings",
                    element: (
                        <TrainerRoute>
                            <MyTrainingsPage />
                        </TrainerRoute>
                    ),
                },
                {
                    path: "*",
                    element: (
                        <Empty
                            style={{
                                height: "90vh",
                                display: "flex",
                                flexDirection: "column",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                            description={<Text>Страница не найдена (404)</Text>}
                        />
                    ),
                },
            ],
        },
    ],
    {
        future: {
            v7_startTransition: true,
            v7_relativeSplatPath: true,
        },
    }
);