import { Layout, Card, Input, Button, Typography, Checkbox } from "antd";
import { UserOutlined, LockOutlined, MailOutlined } from "@ant-design/icons";
import { Link } from "react-router-dom";
import { register } from '../api';
import "../login.css";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const { Content } = Layout;
const { Title, Text } = Typography;

export default function RegistrationPage() {
    const navigate = useNavigate();
    const [data, setData] = useState({
        username: "",
        email: "",
        password: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData(prev => ({ ...prev, [name]: value }));
    };

    const handleRegister = async () => {
        try {
            const result = await register({
                username: data.username,
                email: data.email,
                password: data.password
            });
            console.log(result);

            if (result.message === "User registered successfully") {
                alert("User registered successfully");
                navigate("/login");
            } else {
                if (result.email) {
                    alert(result.email[0]);
                } else if (result.username) {
                    alert(result.username[0]);
                } else if (result.password) {
                    alert(result.password[0]);
                } else {
                    alert("Something went wrong");
                }
            }

            setData({ username: "", email: "", password: "" });
        } catch (err) {
            console.error(err);
            alert("Server error");
        }
    };

    return (
        <Layout className="LoginLayout">
            <Content className="LoginContent">
                <Card className="LoginCard">
                    <Title level={2} className="LoginTitle">
                        Sign Up
                    </Title>

                    <Text className="LoginSubtitle">
                        Create your new account
                    </Text>

                    <div className="LoginForm">

                        <Input
                            name="username" 
                            value={data.username}
                            size="large"
                            placeholder="Username"
                            prefix={<UserOutlined />}
                            className="LoginInput"
                            onChange={handleChange}
                        />

                        <Input
                            name="email"
                            value={data.email}
                            size="large"
                            placeholder="Email"
                            prefix={<MailOutlined />}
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
                                I agree to Terms & Conditions
                            </Checkbox>
                        </div>

                        <Button
                            size="large"
                            type="primary"
                            className="LoginButton"
                            block
                            onClick={handleRegister}
                        >
                            Register
                        </Button>

                        <Text className="LoginRegister">
                            Already have an account? <Link to="/login">Sign in</Link>
                        </Text>

                    </div>
                </Card>
            </Content>
        </Layout>
    );
}