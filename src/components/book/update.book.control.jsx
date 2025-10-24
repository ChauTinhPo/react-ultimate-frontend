import { Input, InputNumber, Modal, notification, Select } from "antd";
import { useEffect, useState } from "react";
import { handleUploadFile, updateBookAPI } from "../../services/api.service";

const UpdateBookControl = (props) => {
    const { openUpdate, setOpenUpdate, dataUpdate, setDataUpdate, loadBook } =
        props;

    const [id, setId] = useState("");
    const [mainText, setMainText] = useState("");
    const [author, setAuthor] = useState("");
    const [price, setPrice] = useState("");
    const [quantity, setQuantity] = useState("");
    const [category, setCategory] = useState("");
    const [preview, setPreview] = useState(null);
    const [selectedFile, setSelectedFile] = useState(null);

    useEffect(() => {
        if (dataUpdate && dataUpdate._id) {
            setId(dataUpdate._id);
            setMainText(dataUpdate.mainText);
            setAuthor(dataUpdate.author);
            setPrice(dataUpdate.price);
            setQuantity(dataUpdate.quantity);
            setCategory(dataUpdate.category);
            setPreview(
                `${import.meta.env.VITE_BACKEND_URL}/images/book/${dataUpdate.thumbnail
                }`
            );
        }
    }, [dataUpdate]);
    const updateBook = async (thumbnail) => {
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
    const handleSubmitBtn = async () => {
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
        await updateBook(thumbnail);
    };
    const resetAndCloseModal = () => {
        setMainText("");
        setAuthor("");
        setPrice("");
        setQuantity("");
        setCategory("");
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
        <Modal
            title="Update Book"
            open={openUpdate}
            onOk={handleSubmitBtn}
            onCancel={resetAndCloseModal}
            maskClosable={false}
            okText="UPDATE"
            closable
        >
            <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                <div>
                    <span>Id</span>
                    <Input value={id} disabled />
                </div>
                <div>
                    <span>Tiêu đề</span>
                    <Input
                        value={mainText}
                        onChange={(e) => setMainText(e.target.value)}
                    />
                </div>
                <div>
                    <span>Tác giả</span>
                    <Input value={author} onChange={(e) => setAuthor(e.target.value)} />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 4 }}>Giá</label>
                    <InputNumber
                        style={{ width: "100%" }}
                        min={0}
                        value={price}
                        onChange={(event) => setPrice(event)}
                    />
                </div>

                <div>
                    <label style={{ display: "block", marginBottom: 4 }}>Số lượng</label>
                    <InputNumber
                        style={{ width: "100%" }}
                        min={0}
                        value={quantity}
                        onChange={(event) => setQuantity(event)}
                    />
                </div>
                <div>
                    <label style={{ display: "block", marginBottom: 4 }}>Thể loại</label>
                    <Select
                        style={{ width: "100%" }}
                        placeholder="Chọn thể loại"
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
                <div>
                    <div>
                        <label
                            htmlFor="btnUpload"
                            style={{
                                display: "block",
                                width: "fit-content",
                                marginTop: "15px",
                                padding: "5px 10px",
                                background: "orange",
                                borderRadius: "5px",
                                cursor: "pointer",
                            }}
                        >
                            Upload Avatar
                        </label>
                        <input
                            type="file"
                            hidden
                            id="btnUpload"
                            onChange={(e) => handleOnchangeFile(e)}
                            onClick={(e) => (e.target.value = null)}
                        />
                    </div>
                    {preview && (
            <>
                            <div
                                style={{
                                    marginTop: "10px",
                                    marginBottom: "15px",
                                    height: "100px",
                                    width: "150px",
                                    border: "2px solid #ccc",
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
            </div>
        </Modal>
    );
};

export default UpdateBookControl;