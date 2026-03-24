import { Layout, Menu, Avatar } from "antd";
import { Link } from "react-router-dom";
import { UserOutlined } from "@ant-design/icons";

const { Header } = Layout;

export default function AppHeader() {
    return (
        <Header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", backgroundColor: "#1f1f1f" }}>
            <Menu
                theme="dark"
                mode="horizontal"
                selectedKeys={[location.pathname.includes("library") ? "library" : "main"]}
                style={{ background: "transparent", flex: 1 }}
            >
                <Menu.Item key="main">
                    <Link to="/store">Game Store</Link>
                </Menu.Item>
                <Menu.Item key="library">
                    <Link to="/library">Library</Link>
                </Menu.Item>
            </Menu>

            <Link to="/profile">
                <Avatar icon={<UserOutlined />} style={{ backgroundColor: "#ff4d4f" }} />
            </Link>
        </Header>
    );
}