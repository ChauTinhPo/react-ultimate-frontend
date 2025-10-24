import React, { useState } from "react";
import {
    Button,
    Input,
    InputNumber,
    message,
    Modal,
    notification,
    Select,
} from "antd";

import { UploadOutlined } from "@ant-design/icons";
import { createBookAPI, handleUploadFile } from "../../services/api.service";

const CreateBookControl = (props) => {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [selectedFile, setSelectedFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const { loadBook } = props;
    const [mainText, setMainText] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmitBtn = async () => {
        if (!selectedFile) {
            notification.error({
                message: "Error",
                description: "Vui lòng chọn file ảnh bìa sách",
            });
        }
        const resUpload = await handleUploadFile(selectedFile, "book");
        if (resUpload.data) {
            /// success
            const newThumbnail = resUpload.data.fileUploaded;
            //step 2: update user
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
                await loadBook(); // reload user data
                notification.success({
                    message: "Create Book",
                    description: "Tạo mới sách THÀNH CÔNG",
                });
            } else {
                notification.error({
                    message: "Error upload file",
                    description: JSON.stringify(resBook.message),
                });
            }
        } else {
            notification.error({
                message: "Error upload file",
                description: JSON.stringify(resUpload.message),
            });
        }
    };
    const resetAndCloseModal = () => {
        setIsCreateOpen(false);
        setMainText("");
        setAuthor("");
        setPrice("");
        setQuantity("");
        setCategory("");
        setSelectedFile(null);
        setPreview(null);
        setIsCreateOpen(false);
    };
    const handleOnchangeFile = async (e) => {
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
                title="Create Book"
                closable={{ "aria-label": "Custom Close Button" }}
                open={isCreateOpen}
                onOk={handleSubmitBtn}
                onCancel={resetAndCloseModal}
                maskClosable={false}
                okText="CREATE"
            >
                <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                    <div>
                        <label style={{ display: "block", marginBottom: 4 }}>Tiêu đề</label>
                        <Input
                            placeholder="Nhập tiêu đề sách"
                            value={mainText}
                            onChange={(e) => setMainText(e.target.value)}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: 4 }}>Tác giả</label>
                        <Input
                            placeholder="Nhập tên tác giả"
                            value={author}
                            onChange={(e) => setAuthor(e.target.value)}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: 4 }}>Giá</label>
                        <InputNumber
                            style={{ width: "100%" }}
                            min={0}
                            placeholder="Nhập giá sách"
                            value={price}
                            onChange={(event) => setPrice(event)}
                        />
                    </div>

                    <div>
                        <label style={{ display: "block", marginBottom: 4 }}>
                            Số lượng
                        </label>
                        <InputNumber
                            style={{ width: "100%" }}
                            min={0}
                            placeholder="Nhập số lượng sách"
                            value={quantity}
                            onChange={(event) => setQuantity(event)}
                        />
                    </div>
                    <div>
                        <label style={{ display: "block", marginBottom: 4 }}>
                            Thể loại
                        </label>
                        <Select
                            style={{ width: "100%" }}
                            placeholder="Chọn thể loại"
                            defaultValue="Arts"
                            value={category}
                            onChange={(value) => setCategory(value)}
                            options={[
                                { value: "Arts", label: "Arts" },
                                { value: "Business", label: "Business" },
                                { value: "Comics", label: "Comics" },
                                { value: "Cooking", label: "Cooking" },
                                { value: "Entertainment", label: "Entertainment" },
                                { value: "History", label: "History" },
                                { value: "Music", label: "Music" },
                                { value: "Sports", label: "Sports" },
                                { value: "Teen", label: "Teen" },
                                { value: "Travel", label: "Travel" },
                            ]}
                        />
                    </div>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "center", // Căn giữa theo chiều ngang
                        }}
                    >
                        <label
                            htmlFor="btnUpload"
                            style={{
                                display: "inline-block",
                                padding: "6px 12px",
                                backgroundColor: "#1890ff",
                                color: "#fff",
                                borderRadius: "4px",
                                cursor: "pointer",
                            }}
                        >
                            <UploadOutlined /> Upload File
                        </label>
                        <input
                            type="file"
                            hidden
                            id="btnUpload"
                            onChange={(e) => handleOnchangeFile(e)}
                            onClick={(e) => (e.target.value = null)} // Để reset file khi chọn lại
                        />
                    </div>
                    {preview && (
                        <>
                            <div
                                style={{
                                    // marginTop: "10px",
                                    // marginBottom: "15px",
                                    // height: "100px",
                                    // width: "150px",
                                    // border: "2px solid #ccc",
                                    marginTop: "10px",
                                    height: "200px",
                                    width: "auto",
                                    border: "1px solid #ddd",
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    background: "#f9f9f9",
                                }}
                            >
                                <img
                                    style={{
                                        height: "100%",
                                        width: "100%",
                                        objectFit: "contain",
                                    }}
                                    src={preview}
                                />
                            </div>
                        </>
                    )}
                </div>
            </Modal>
        </>
    );
};

export default CreateBookControl;