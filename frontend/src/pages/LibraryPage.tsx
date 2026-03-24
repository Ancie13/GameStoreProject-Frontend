import { useEffect, useState } from "react";
import { Layout, Card, Typography, Row, Col } from "antd";
import AppHeader from "./Header";
import AppFooter from "./Footer";
import { getLibrary } from "../api";
import { Link } from "react-router-dom";
import "../login.css";

const { Content } = Layout;
const { Title, Text } = Typography;

interface Game {
    id: number;
    title: string;
    description: string;
    image: string;
}

interface LibraryItem {
    id: number;
    game: Game;
}

export default function LibraryPage() {
    const [library, setLibrary] = useState<LibraryItem[]>([]);

    useEffect(() => {
        async function fetchLibrary() {
            try {
                const data = await getLibrary();
                setLibrary(data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchLibrary();
    }, []);

    return (
        <Layout className="LoginLayout">
            <AppHeader />

            <Content style={{ padding: "20px 50px" }}>
                <Title style={{ color: "#fff" }}>My Library</Title>

                <Row gutter={[20, 20]}>
                    {library.map(item => (
                        <Col key={item.id} xs={24} sm={12} md={8} lg={6}>
                            <Link to={`/game/${item.game.id}`}>
                                <Card
                                    hoverable
                                    className="game-card"
                                    cover={
                                        <img
                                            src={item.game.image || "/img/No_data.webp"}
                                            className="game-cover"
                                        />
                                    }
                                >
                                    <Title level={4} style={{ color: "#fff" }}>
                                        {item.game.title}
                                    </Title>

                                    <Text style={{ color: "#ccc" }}>
                                        {item.game.description}
                                    </Text>
                                </Card>
                            </Link>
                        </Col>
                    ))}
                </Row>
            </Content>

            <AppFooter />
        </Layout>
    );
}