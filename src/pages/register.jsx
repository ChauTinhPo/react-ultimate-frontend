import { Button, Col, Divider, Form, Input, notification, Row, Typography, Card } from "antd";
import { registerUserAPI } from "../services/api.service";
import { Link, useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

const RegisterPage = () => {
    const [form] = Form.useForm();
    const navigate = useNavigate();

    const onFinish = async (values) => {
        const res = await registerUserAPI(
            values.fullName,
            values.email,
            values.password,
            values.phone
        );
        if (res.data) {
            notification.success({
                message: "Register user",
                description: "Tạo người dùng thành công 🎉",
            });
            navigate("/login");
        } else {
            notification.error({
                message: "Register user error",
                description: JSON.stringify(res.message),
            });
        }
    };

    return (
        <Row
            justify="center"
            align="middle"
            style={{
                minHeight: "100vh",
                background: "linear-gradient(135deg, #f0f5ff 0%, #ffffff 100%)",
            }}
        >
            <Col xs={22} sm={18} md={12} lg={8}>
                <Card
                    style={{
                        borderRadius: 12,
                        boxShadow: "0 6px 20px rgba(0,0,0,0.1)",
                        padding: "30px 25px",
                    }}
                >
                    <div style={{ textAlign: "center", marginBottom: 25 }}>
                        <Title level={3} style={{ marginBottom: 4 }}>
                            Đăng ký tài khoản
                        </Title>
                        <Text type="secondary">Tạo tài khoản mới để bắt đầu 🚀</Text>
                    </div>

                    <Form
                        form={form}
                        layout="vertical"
                        onFinish={onFinish}
                        size="large"
                        requiredMark={false}
                    >
                        {/* Full name */}
                        <Row justify="center">
                            <Col xs={24}>
                                <Form.Item
                                    label={<strong>Full Name</strong>}
                                    name="fullName"
                                    rules={[{ required: true, message: "Please input your fullname!" }]}
                                >
                                    <Input placeholder="Nhập họ và tên của bạn" />
                                </Form.Item>
                            </Col>
                        </Row>

                        {/* Email */}
                        <Row justify="center">
                            <Col xs={24}>
                                <Form.Item
                                    label={<strong>Email</strong>}
                                    name="email"
                                    rules={[
                                        { required: true, message: "Please input your email!" },
                                        { type: "email", message: "Email không đúng định dạng" },
                                    ]}
                                >
                                    <Input placeholder="Nhập địa chỉ email" />
                                </Form.Item>
                            </Col>
                        </Row>

                        {/* Password */}
                        <Row justify="center">
                            <Col xs={24}>
                                <Form.Item
                                    label={<strong>Password</strong>}
                                    name="password"
                                    rules={[{ required: true, message: "Please input your password!" }]}
                                >
                                    <Input.Password placeholder="Nhập mật khẩu" />
                                </Form.Item>
                            </Col>
                        </Row>

                        {/* Phone */}
                        <Row justify="center">
                            <Col xs={24}>
                                <Form.Item
                                    label={<strong>Phone number</strong>}
                                    name="phone"
                                    rules={[
                                        {
                                            required: true,
                                            pattern: new RegExp(/^\d{9,11}$/),
                                            message: "Số điện thoại không hợp lệ",
                                        },
                                    ]}
                                >
                                    <Input placeholder="Nhập số điện thoại" />
                                </Form.Item>
                            </Col>
                        </Row>

                        {/* Buttons */}
                        <Row justify="center" style={{ marginTop: 10 }}>
                            <div style={{ display: "flex", gap: "10px" }}>
                                <Button
                                    type="primary"
                                    shape="round"
                                    style={{ minWidth: 120 }}
                                    onClick={() => form.submit()}
                                >
                                    Register
                                </Button>
                                <Button
                                    shape="round"
                                    onClick={() => {
                                        form.setFieldsValue({
                                            email: "tanphong2525@gmail.com",
                                            fullName: "tanphong2525",
                                        });
                                    }}
                                >
                                    Test
                                </Button>
                            </div>
                        </Row>

                        <Divider style={{ margin: "25px 0 15px" }} />

                        <Row justify="center">
                            <Text>Bạn đã có tài khoản? </Text>
                            <Link to="/login" style={{ marginLeft: 6, fontWeight: 500 }}>
                                Đăng nhập tại đây
                            </Link>
                        </Row>
                    </Form>
                </Card>
            </Col>
        </Row>
    );
};

export default RegisterPage;
