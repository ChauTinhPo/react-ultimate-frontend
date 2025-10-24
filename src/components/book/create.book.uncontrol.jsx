import { UploadOutlined } from "@ant-design/icons";
import {
    Button,
    Form,
    Input,
    InputNumber,
    Modal,
    notification,
    Select,
} from "antd";
import { useState } from "react";
import { createBookAPI, handleUploadFile } from "../../services/api.service";

const CreateBookUncontrol = (props) => {
    const { loadBook } = props;
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [form] = Form.useForm();
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);

    const handleSubmitBtn = async (values) => {
        if (!selectedFile) {
            notification.error({
                message: "Error",
                description: "Vui lòng chọn file ảnh bìa sách",
            });
            return;
        }

        const resUpload = await handleUploadFile(selectedFile, "book");
        if (resUpload.data) {
            const newThumbnail = resUpload.data.fileUploaded;
            const { mainText, author, price, quantity, category } = values;

            const resBook = await createBookAPI(
                newThumbnail,
                mainText,
                author,
                price,
                quantity,
                category
            );

            if (resBook.data) {
                resetAndCloseModal();
                await loadBook();
                notification.success({
                    message: "Create Book",
                    description: "Tạo mới sách THÀNH CÔNG",
                });
            } else {
                notification.error({
                    message: "Lỗi tạo sách",
                    description: JSON.stringify(resBook.message),
                });
            }
        } else {
            notification.error({
                message: "Lỗi upload ảnh",
                description: JSON.stringify(resUpload.message),
            });
        }
    };

    const resetAndCloseModal = () => {
        form.resetFields();
        setSelectedFile(null);
        setPreview(null);
        setIsCreateOpen(false);
    };

    const handleOnchangeFile = (e) => {
        if (!e.target.files || e.target.files.length === 0) {
            setSelectedFile(null);
            setPreview(null);
            return;
        }
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    return (
    <>
            <div className="user-form" style={{ margin: "10px 0" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <h3>Table Book</h3>
                    <Button onClick={() => setIsCreateOpen(true)} type="primary">
                        Create Book
                    </Button>
                </div>
            </div>
            <Modal
                title={
                    <h3
                        style={{
                            fontSize: "20px",
                            fontWeight: "600",
                            margin: 0,
                            color: "#1890ff",
                            gap: "8px",
                            textAlign: "center",
                            width: "100%",
                        }}
                    >
                        📚 Tạo Mới Sách
                    </h3>
                }
                open={isCreateOpen}
                onOk={() => form.submit()}
                // okButtonProps={{ loading: true }}
                onCancel={resetAndCloseModal}
                maskClosable={false}
                okText="CREATE"
                cancelText="Cancel"
                centered
                destroyOnClose
            >
                <Form
                    form={form}
                    onFinish={handleSubmitBtn}
                    layout="vertical"
                    style={{
                        maxWidth: 600,
                        padding: "10px 5px",
                        borderRadius: "8px",
                    }}
                >
                    <Form.Item
                        label={<strong>📘 Tiêu Đề</strong>}
                        name="mainText"
                        rules={[{ required: true, message: "Vui lòng nhập tiêu đề" }]}
                    >
                        <Input placeholder="Nhập tiêu đề sách..." />
                    </Form.Item>

                    <Form.Item
                        label={<strong>✍️ Tác giả</strong>}
                        name="author"
                        rules={[{ required: true, message: "Vui lòng nhập tác giả" }]}
                    >
                        <Input placeholder="Nhập tên tác giả..." />
                    </Form.Item>

                    <Form.Item
                        label={<strong>💰 Giá tiền</strong>}
                        name="price"
                        rules={[{ required: true, message: "Vui lòng nhập giá tiền" }]}
                    >
                        <InputNumber
                            placeholder="Nhập giá sách..."
                            style={{ width: "100%" }}
                            min={0}
                        />
                    </Form.Item>

                    <Form.Item
                        label={<strong>🔢 Số lượng</strong>}
                        name="quantity"
                        rules={[{ required: true, message: "Vui lòng nhập số lượng" }]}
                    >
                        <InputNumber
                            placeholder="Nhập số lượng sách..."
                            style={{ width: "100%" }}
                            min={0}
                        />
                    </Form.Item>

                    <Form.Item
                        label={<strong>🏷️ Thể loại</strong>}
                        name="category"
                        rules={[{ required: true, message: "Vui lòng chọn thể loại" }]}
                    // initialValue="Arts"
                    >
                        <Select
                            placeholder="Chọn thể loại sách"
                            options={[
                                { value: "Arts", label: "Arts 🎨" },
                                { value: "Business", label: "Business 💼" },
                                { value: "Comics", label: "Comics 📚" },
                                { value: "Cooking", label: "Cooking 🍳" },
                                { value: "Entertainment", label: "Entertainment 🎭" },
                                { value: "History", label: "History 📜" },
                                { value: "Music", label: "Music 🎵" },
                                { value: "Sports", label: "Sports 🏀" },
                                { value: "Teen", label: "Teen 👧👦" },
                                { value: "Travel", label: "Travel ✈️" },
                            ]}
                        />
                    </Form.Item>

                    <div style={{ textAlign: "center", marginBottom: 12 }}>
                        <label
                            htmlFor="btnUpload"
                            style={{
                                display: "inline-block",
                                padding: "10px 20px",
                                background: "linear-gradient(to right, #00c6ff, #0072ff)",
                                color: "white",
                                borderRadius: "6px",
                                cursor: "pointer",
                                fontWeight: 500,
                                boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
                            }}
                        >
                            <UploadOutlined /> Upload Ảnh Bìa
                        </label>
                        <input
                            type="file"
                            hidden
                            id="btnUpload"
                            onChange={handleOnchangeFile}
                            onClick={(e) => (e.target.value = null)}
                            style={{ display: "none" }}
                        />
                    </div>

                    {preview && (
                        <div
                            style={{
                                marginTop: "15px",
                                height: "200px",
                                border: "2px dashed #91d5ff",
                                backgroundColor: "#f0faff",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                borderRadius: "8px",
                            }}
                        >
                            <img
                                src={preview}
                                alt="Preview"
                                style={{
                                    maxHeight: "100%",
                                    maxWidth: "100%",
                                    objectFit: "contain",
                                }}
                            />
                        </div>
                    )}
                </Form>
            </Modal>
        </>
    );
};

export default CreateBookUncontrol;