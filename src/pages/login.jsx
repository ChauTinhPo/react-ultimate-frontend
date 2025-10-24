import { ArrowRightOutlined } from "@ant-design/icons";
import { Button, Col, Divider, Form, Input, Row, Typography, Card, message, notification } from "antd";
import { Link, useNavigate } from "react-router-dom";
import { loginAPI } from "../services/api.service";
import { useContext, useState } from "react";
import { AuthContext } from "../components/context/auth.context";

const { Title, Text } = Typography;

const LoginPage = () => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const {setUser} = useContext(AuthContext);

    const onFinish = async (values) => {
        setLoading(true)
        const res = await loginAPI(values.email, values.password);
        if (res.data) {
            message.success("Đăng nhập thành công"),
                localStorage.setItem("access_token", res.data.access_token);
            navigate("/");
setUser(res.data.user)
        } else {
            notification.error({
                message: "Error Login",
                description: JSON.stringify(res.message)
            })
        }
        setLoading(false)
    };

    return (
        <Row justify="center" align="middle" style={{ minHeight: "100vh", background: "#f5f7fa" }}>
            <Col xs={22} sm={16} md={10} lg={6}>
                <Card
                    style={{
                        borderRadius: 12,
                        boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
                        padding: "30px 25px",
                    }}
                >
                    <div style={{ textAlign: "center", marginBottom: 20 }}>
                        <Title level={3} style={{ marginBottom: 5 }}>
                            Đăng nhập
                        </Title>
                        <Text type="secondary">Chào mừng bạn quay trở lại 👋</Text>
                    </div>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        requiredMark={false}
                        size="large"
                    >
                        <Form.Item
                            label={<strong>Email</strong>}
                            name="email"
                            rules={[
                                { required: true, message: "Email không được để trống!" },
                                { type: "email", message: "Email không đúng định dạng" },
                            ]}
                        >
                            <Input placeholder="Nhập email của bạn" />
                        </Form.Item>

                        <Form.Item
                            label={<strong>Password</strong>}
                            name="password"
                            rules={[{ required: true, message: "Password không được để trống!" }]}
                        >
                            <Input.Password onKeyDown={(event)=>{if(event.key =='Enter') form.submit()}} />
                        </Form.Item>

                        <Form.Item>
                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Button
                                    loading={loading}
                                    type="primary"
                                    onClick={() => form.submit()}>
                                    Đăng nhập

                                </Button>

                                <Link to="/" style={{ color: "#1677ff", fontWeight: 500 }}>
                                    Trang chủ <ArrowRightOutlined />
                                </Link>
                            </div>
                        </Form.Item>
                    </Form>

                    <Divider plain>Hoặc</Divider>

                    <div style={{ textAlign: "center" }}>
                        <Text>Bạn chưa có tài khoản? </Text>
                        <Link to="/register" style={{ fontWeight: 500 }}>
                            Đăng ký ngay
                        </Link>
                    </div>
                </Card>
            </Col>
        </Row>
    );
};

export default LoginPage;
