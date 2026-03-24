import { useEffect, useState } from "react";
import { Layout, Card, Input, Button, Typography, Row, Col, message, Upload } from "antd";
import { UploadOutlined } from "@ant-design/icons";
import AppHeader from "./Header";
import { getProfile, updateProfile } from "../api";
import AppFooter from "./Footer";
import { logout } from "../components/auth";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function ProfilePage() {
    const [data, setData] = useState({
        username: "",
        email: "",
        password: "",
        balance: 0,
        image: null as File | null,
        preview: ""
    });

    const [loading, setLoading] = useState(false);

    useEffect(() => {
        async function fetchProfile() {
            const res = await getProfile();

            setData(prev => ({
                ...prev,
                username: res.username,
                email: res.email,
                balance: res.balance,
                preview: res.image
            }));
        }

        fetchProfile();
    }, []);

    const handleChange = (e: any) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const handleImage = (file: File) => {
        setData(prev => ({
            ...prev,
            image: file,
            preview: URL.createObjectURL(file)
        }));
        return false;
    };

    const handleUpdate = async () => {
        setLoading(true);

        const res = await updateProfile(data);

        if (res.error) {
            message.error(res.error);
        } else {
            message.success("Profile updated");
        }

        setLoading(false);
    };

    return (
        <Layout className="LoginLayout">
            <AppHeader />

            <Content style={{ padding: "40px 80px" }}>
                <Card className="profile-card">

                    <Title style={{ color: "#fff" }}>Profile</Title>

                    {/* AVATAR */}
                    <div style={{ textAlign: "center", marginBottom: "30px" }}>
                        <img
                            src={data.preview ? `http://127.0.0.1:8000${data.preview}` : "/img/No_data.webp"} 
                            className="profile-avatar"
                        />

                        <Upload beforeUpload={handleImage} showUploadList={false}>
                            <Button icon={<UploadOutlined />} className="update-button">
                                Change Avatar
                            </Button>
                        </Upload>
                    </div>

                    {/* USERNAME */}
                    <Row className="profile-row">
                        <Col span={16}>
                            <Text className="profile-label">Username</Text>
                            <Input
                                name="username"
                                value={data.username}
                                onChange={handleChange}
                                className="LoginInput"
                            />
                        </Col>

                        <Col>
                            <Button onClick={handleUpdate} loading={loading} className="update-button">
                                Update
                            </Button>
                        </Col>
                    </Row>

                    {/* EMAIL */}
                    <Row className="profile-row">
                        <Col span={16}>
                            <Text className="profile-label">Email</Text>
                            <Input
                                name="email"
                                value={data.email}
                                onChange={handleChange}
                                className="LoginInput"
                            />
                        </Col>

                        <Col>
                            <Button onClick={handleUpdate} loading={loading} className="update-button">
                                Update
                            </Button>
                        </Col>
                    </Row>

                    {/* PASSWORD */}
                    <Row className="profile-row">
                        <Col span={16}>
                            <Text className="profile-label">New Password</Text>
                            <Input.Password
                                name="password"
                                value={data.password}
                                onChange={handleChange}
                                className="LoginInput"
                                placeholder="Leave empty to keep current"
                            />
                        </Col>

                        <Col>
                            <Button onClick={handleUpdate} loading={loading} className="update-button">
                                Update
                            </Button>
                        </Col>
                    </Row>

                    {/* BALANCE */}
                    <Row className="profile-row">
                        <Col span={16}>
                            <Text className="profile-label">Balance</Text>
                            <Input value={`$${data.balance}`} disabled className="LoginInput" />
                        </Col>
                    </Row>

                    <div style={{ textAlign: "center", marginTop: "30px" }}>
                        <Button danger onClick={logout}>
                            Log out
                        </Button>
                    </div>

                </Card>
            </Content>
            <AppFooter/>
        </Layout>
    );
}