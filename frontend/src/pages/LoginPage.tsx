import { Layout, Card, Input, Button, Typography, Checkbox, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";

import { login } from "../api";
import { setToken, fetchUser } from "../components/auth";

import "../login.css";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function LoginPage() {
    const navigate = useNavigate();

    const [data, setData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const handleLogin = async () => {
        setLoading(true);

        try {
            const result = await login(data);
            console.log(result)
            if (result.access) {
                setToken(result.access);

                await fetchUser();

                message.success("Login successful");

                navigate("/store");
            } else {
                message.error(result.error || "Login failed");
            }

            message.error(result.error || result.message || "Login failed");

        } catch (err) {
            console.error(err);
            message.error("Server error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Layout className="LoginLayout">
            <Content className="LoginContent">

                <Card className="LoginCard">

                    <Title level={2} className="LoginTitle">
                        Sign In
                    </Title>

                    <Text className="LoginSubtitle">
                        Enter your credentials
                    </Text>

                    <div className="LoginForm">

                        <Input
                            name="email"
                            value={data.email}
                            size="large"
                            placeholder="Email"
                            prefix={<UserOutlined />}
                            className="LoginInput"
                            onChange={handleChange}
                        />

                        <Input.Password
                            name="password"
                            value={data.password}
                            size="large"
                            placeholder="Password"
                            prefix={<LockOutlined />}
                            className="LoginInput"
                            onChange={handleChange}
                        />

                        <div className="LoginOptions">
                            <Checkbox className="LoginCheckbox">
                                Remember me
                            </Checkbox>
                        </div>

                        <Button
                            size="large"
                            type="primary"
                            className="LoginButton"
                            block
                            loading={loading}
                            onClick={handleLogin}
                        >
                            Login
                        </Button>

                        <Text className="LoginRegister">
                            No account? <Link to="/register">Sign up</Link>
                        </Text>

                    </div>

                </Card>

            </Content>
        </Layout>
    );
}