import { Layout, Typography } from "antd";

const { Footer } = Layout;
const { Text, Link } = Typography;

export default function AppFooter() {
    return (
        <Footer className="app-footer">
            <div className="footer-content">

                <Text className="footer-text">
                    © 2026 Game Store. All rights reserved.
                </Text>

                <div className="footer-links">
                    <Link href="#" className="footer-link">
                        Contact Us
                    </Link>

                    <Link href="#" className="footer-link">
                        Terms
                    </Link>

                    <Link href="#" className="footer-link">
                        Privacy
                    </Link>
                </div>

            </div>
        </Footer>
    );
}