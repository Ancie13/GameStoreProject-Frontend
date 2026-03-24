import { useEffect, useState } from "react";
import { Layout, Card, Typography, Row, Col } from "antd";
import AppHeader from "./Header";
import "../login.css";
import { getGames } from "../api";
import AppFooter from "./Footer";
import { Link } from "react-router-dom";

const { Content } = Layout;
const { Title, Text } = Typography;

interface Game {
    id: number;
    title: string;
    description: string;
    image: string;
}

export default function StorePage() {
    const [games, setGames] = useState<Game[]>([]);

    useEffect(() => {
        async function fetchGames() {
            try {
                const data = await getGames();
                setGames(data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchGames();
    }, []);

    return (
        <Layout className="LoginLayout">
            <AppHeader />
            <Content style={{ padding: "20px 50px" }}>
                <Row gutter={[20, 20]}>
                    {games.map(game => (
                        <Col key={game.id} xs={24} sm={12} md={8} lg={6}>
                            <Link to={`/game/${game.id}`}>
                                <Card
                                    hoverable
                                    className="game-card"
                                    cover={
                                        <img
                                            src={game.image || "/img/No_data.webp"}
                                            alt="No data"
                                            className="game-cover"
                                            onError={(e) => {
                                                e.currentTarget.src = "/img/No_data.webp";
                                            }}
                                        />
                                    }
                                >
                                    <Title level={4} style={{ color: "#fff" }}>{game.title}</Title>
                                    <Text className="game-description" style={{ color: "#ccc" }}>{game.description}</Text>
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