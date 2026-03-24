import { useEffect, useState } from "react";
import { Layout, Typography, Button, Row, Col, Tag, message } from "antd";
import { useParams } from "react-router-dom";
import { getGame, buyGame } from "../api";
import AppHeader from "./Header";
import "../login.css";
import AppFooter from "./Footer";

const { Content } = Layout;
const { Title, Text } = Typography;

interface Game {
    id: number;
    title: string;
    description: string;
    price: number;
    image: string;
    release_date: string;
    developer: string;
    genre: string;
}

export default function GamePage() {
    const { id } = useParams();
    const [game, setGame] = useState<Game | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchGame() {
            try {
                const data = await getGame(Number(id));
                setGame(data);
            } catch (err) {
                console.error(err);
            }
        }
        fetchGame();
    }, [id]);

    const handleBuy = async () => {
        setLoading(true);
        try {
            const res = await buyGame({
                game_id: id
            });

            if (res.error) {
                message.error(res.error);
            } else {
                message.success("Game purchased!");
            }
        } catch (err) {
            message.error("Purchase failed");
        }
        setLoading(false);
    };

    if (!game) return <div style={{ color: "#0f0f10" }}>Loading...</div>;

    return (
        <Layout className="LoginLayout">
            <AppHeader />

            <Content style={{ padding: "40px 80px" }}>
                <Row gutter={[40, 40]}>
                    
                    {/* IMAGE */}
                    <Col xs={24} md={10}>
                        <div className="game-image-wrapper">
                            <img
                                src={game.image || "/img/No_data.webp"}
                                className="game-page-image"
                            />
                        </div>
                    </Col>

                    {/* INFO */}
                    <Col xs={24} md={14}>
                        <Title style={{ color: "#fff" }}>
                            {game.title}
                        </Title>

                        <Text style={{ color: "#aaa", fontSize: "16px" }}>
                            {game.description}
                        </Text>

                        <div style={{ marginTop: "20px" }}>
                            <Tag color="red">{game.genre}</Tag>
                            <Tag color="blue">{game.developer}</Tag>
                        </div>

                        <div style={{ marginTop: "20px" }}>
                            <Text style={{ color: "#888" }}>
                                Release date: {new Date(game.release_date).toLocaleDateString()}
                            </Text>
                        </div>

                        {/* PRICE + BUTTON */}
                        <div className="buy-block">
                            <Title level={3} style={{ color: "#fff" }}>
                                ${game.price}
                            </Title>

                            <Button
                                type="primary"
                                size="large"
                                loading={loading}
                                className="buy-button"
                                onClick={handleBuy}
                            >
                                Buy Game
                            </Button>
                        </div>
                    </Col>
                </Row>
            </Content>

            <AppFooter />
        </Layout>
    );
}