import { Button, Input, Modal, notification } from 'antd';
import { useState } from 'react';
import { createUserAPI } from '../../services/api.service';
const UserForm = (props) => {
    const { loadUser } = props;
    const [fullName, setfullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");

    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleSubmitBtn = async () => {

        const res = await createUserAPI(fullName, email, password, phone);

        if (res.data) {
            notification.success({
                message: "Create user",
                description: "Tao user thanh cong"
            })
            resetAndCloseModal();
            await loadUser();
        }
        else {
            notification.error({
                message: "create user",
                description: JSON.stringify(res.message)
            })
        }
    }
    const resetAndCloseModal = () => {
        setIsModalOpen(false);
        setfullName("");
        setEmail("");
        setPassword("");
        setPhone("");
    }
    return (
        <div className="user-form" style={{ margin: "20px 0" }}>


            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <h3>Table Users</h3>
                <Button
                    onClick={() => setIsModalOpen(true)}
                    type='primary'>Create User</Button>
            </div>

            <Modal
                title="Create User"
                open={isModalOpen}
                onOk={() => handleSubmitBtn()}
                onCancel={() => resetAndCloseModal()}
                maskClosable={false}
                okText={"CREATE"}
            >
                <div style={{ display: "flex", gap: "15px", flexDirection: "column" }}>
                    <div>
                        <span>Full Name</span>
                        <Input
                            value={fullName}
                            onChange={(event) => { setfullName(event.target.value) }}
                        />
                    </div>
                    <div>
                        <span>
                            Email
                        </span>
                        <Input
                            value={email}
                            onChange={(event) => { setEmail(event.target.value) }}
                        />
                    </div>
                    <div>
                        <span>
                            Password
                        </span>
                        <Input.Password
                            value={password}
                            onChange={(event) => { setPassword(event.target.value) }}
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
        </div>
    )
}
export default UserForm