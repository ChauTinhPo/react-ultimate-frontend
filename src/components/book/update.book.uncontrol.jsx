import { UploadOutlined } from "@ant-design/icons";
import { Form, Input, InputNumber, Modal, notification, Select } from "antd";
import { useEffect, useState } from "react";
import { handleUploadFile, updateBookAPI } from "../../services/api.service";

const UpdateBookUncontrol = (props) => {
    const { openUpdate, setOpenUpdate, dataUpdate, setDataUpdate, loadBook } =
        props;
    const [form] = Form.useForm();
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    useEffect(() => {
        if (dataUpdate && dataUpdate._id) {
            form.setFieldsValue({
                id: dataUpdate._id,
                mainText: dataUpdate.mainText,
                author: dataUpdate.author,
                price: dataUpdate.price,
                quantity: dataUpdate.quantity,
                category: dataUpdate.category,
            });
            setPreview(
                `${import.meta.env.VITE_BACKEND_URL}/images/book/${dataUpdate.thumbnail
                }`
            );
        }
    }, [dataUpdate]);
    const updateBook = async (thumbnail, values) => {
        const { id, mainText, author, price, quantity, category } = values;
        const res = await updateBookAPI(
            id,
            thumbnail,
            mainText,
            author,
            price,
            quantity,
            category
        );
        if (res.data) {
            resetAndCloseModal();
            await loadBook();
            notification.success({
                message: "Update Book",
                description: "CẬP NHẬT SÁCH THÀNH CÔNG",
            });
        } else {
            notification.error({
                message: "Error update book",
                description: JSON.stringify(res.message),
            });
        }
    };
    const handleSubmitBtn = async (values) => {
        //Trường hợp có file và ảnh review
        if (!selectedFile && !preview) {
            notification.error({
                message: "Error",
                description: "Vui lòng chọn file ảnh bìa sách",
            });
            return;
        }
        let thumbnail = "";
        // có ảnh preview và không có file => không upload file
        if (!selectedFile && preview) {
            thumbnail = dataUpdate.thumbnail;
        } else {
            // có ảnh preview và có file => upload file
            const resUpload = await handleUploadFile(selectedFile, "book");
            if (resUpload.data) {
                /// success
                thumbnail = resUpload.data.fileUploaded;
            } else {
                // lỗi upload file
                notification.error({
                    message: "Error upload file",
                    description: JSON.stringify(resUpload.message),
                });
                return;
            }
        }
        await updateBook(thumbnail, values);
    };
    const resetAndCloseModal = () => {
        form.resetFields();
        setSelectedFile(null);
        setPreview(null);
        setDataUpdate(null);
        setOpenUpdate(false);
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
                        📚 Cập Nhập Sách
                    </h3>
                }
                open={openUpdate}
                onOk={() => form.submit()}
                onCancel={resetAndCloseModal}
                maskClosable={false}
                okText="UPDATE"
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
                    <Form.Item label={<strong>📘 ID</strong>} name="id">
                        <Input disabled />
                    </Form.Item>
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
export default UpdateBookUncontrol;