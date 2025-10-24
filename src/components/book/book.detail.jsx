import { Descriptions, Divider, Modal, notification } from "antd";
import { useState } from "react";
const BookDetail = (props) => {
    const { dataDetail, setDataDetail, openDetail, setOpenDetail } = props;
    return (
        <Modal
            title="Chi Tiết Sách"
            open={openDetail}
            onCancel={() => {
                setDataDetail(null);
                setOpenDetail(false);
            }}
            footer={null}
            width={600}
        >
            {dataDetail && (
                <div>
                    <Descriptions
                        column={1}
                        bordered
                        size="middle"
                        labelStyle={{ fontWeight: 600 }}
                    >
                        {/* <Descriptions.Item label="ID">{dataDetail._id}</Descriptions.Item> */}
                        <Descriptions.Item label="Tiêu Đề">
                            {dataDetail.mainText}
                        </Descriptions.Item>
                        <Descriptions.Item label="Tác Giả">
                            {dataDetail.author}
                        </Descriptions.Item>
                        <Descriptions.Item label="Giá">
                            {dataDetail.price}
                        </Descriptions.Item>
                        <Descriptions.Item label="Số Lượng">
                            {dataDetail.quantity}
                        </Descriptions.Item>
                        <Descriptions.Item label="Thể Loại">
                            {dataDetail.category}
                        </Descriptions.Item>
                    </Descriptions>
                    <Divider />
                    <div
                        style={{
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
                                maxHeight: "100%",
                                maxWidth: "100%",
                                objectFit: "contain",
                            }}
                            src={`${import.meta.env.VITE_BACKEND_URL}/images/book/${dataDetail.thumbnail
                                }`}
                        />
                    </div>
                </div>
            )}
        </Modal>
    );
};
export default BookDetail;