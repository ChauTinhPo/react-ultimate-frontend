import { useEffect, useState } from "react";
import { Input, Modal, notification } from 'antd';
import {  updateUserAPI } from "../../services/api.service";

const UpdateUserModal = (props) => {
    const [id, setId] = useState("");
    const [fullName, setfullName] = useState("");
    const [phone, setPhone] = useState("");
    const { isModalUpdateOpen, setisModalUpdateOpen, dataUpdate, setDataUpdate,
        loadUser
    } = props;
    useEffect(() => {
        if (dataUpdate) {
            setId(dataUpdate._id);
            setfullName(dataUpdate.fullName);
            setPhone(dataUpdate.phone);
        }
    }, [dataUpdate])
    const handleSubmitBtn = async () => {

        const res = await updateUserAPI(id, fullName, phone);
        if (res.data) {
            notification.success({
                message: "Update user",
                description: "Cap nhat user thanh cong"
            })
            resetAndCloseModal();
            await loadUser();
        }
        else {
            notification.error({
                message: "Error Update user",
                description: JSON.stringify(res.message)
            })
        }
    }
    const resetAndCloseModal = () => {
        setisModalUpdateOpen(false);
        setfullName("");
        setId("");
        setPhone("");
        setDataUpdate(null)

    }
    return (
        <Modal
            title="Update User"
            open={isModalUpdateOpen}
            onOk={() => handleSubmitBtn()}
            onCancel={() => resetAndCloseModal()}
            maskClosable={false}
            okText={"Save"}
        >
            <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                <div>
                    <span>
                        Id
                    </span>
                    <Input
                        value={id}
                        disabled
                    />
                </div>
                <div>
                    <span>Full Name</span>
                    <Input
                        value={fullName}
                        onChange={(event) => { setfullName(event.target.value) }}
                    />
                </div>
                <div>
                    <span>
                        Phone Number
                    </span>
                    <Input
                        value={phone}
                        onChange={(event) => { setPhone(event.target.value) }}
                    />
                </div>
            </div>
        </Modal>
    )
}
export default UpdateUserModal