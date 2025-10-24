import { Button, Drawer, notification } from "antd"
import { useState } from "react";
import { handleUploadFile, updateUserAvatarAPI } from "../../services/api.service";

const ViewUserDetail = (props) => {

    const {
        dataDetail,
        setDataDetail,
        isDetailOpen,
        setIsDetailOpen,
        loadUser
    } = props;
    const [selectedFile, setSelectedFile] = useState()
    const [preview, setPreview] = useState()
    const handelOnChangeFile = (event) => {
        if (!event.target.files || event.target.files.length === 0) {
            setSelectedFile(null);
            setPreview(null)
            return;
        }
        const file = event.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreview(URL.createObjectURL(file))
        }

    }
    const handleUpdateUserAvatar = async () => {
        const resUpload = await handleUploadFile(selectedFile, "avatar");
        if (resUpload.data) {
            //success
            const newAvatar = resUpload.data.fileUploaded;
            const resUpdateAvatar = await updateUserAvatarAPI(newAvatar, dataDetail._id, dataDetail.fullName, dataDetail.phone)
            if (resUpdateAvatar.data) {
                setIsDetailOpen(false);
                setSelectedFile(null);
                setPreview(null);
                await loadUser();
                notification.success({

                    message: "Update User Avater",
                    description: "Cập nhật avatar thành công"
                })
            } else {
                notification.error({
                    message: "Error update avatar",
                    description: JSON.stringify(resUpdateAvatar.message)
                })
            }

        } else {
            notification.error({
                message: "Error upload file",
                description: JSON.stringify(resUpload.message)
            })

        }
    }
    return (
        <Drawer
            width={"40vw"}
            title="Chi tiet User"
            onClose={() => {
                setDataDetail(null);
                setIsDetailOpen(false)
            }}
            open={isDetailOpen}
        >
            {dataDetail ? <>
                <p>Id: {dataDetail._id}</p>
                <br />
                <p>FullName: {dataDetail.fullName}</p>
                <br />
                <p>Email: {dataDetail.email}</p>
                <br />
                <p>Phone Number: {dataDetail.phone}</p>
                <br />
                <p>Avatar: </p>

                <div style={{
                    marginTop: "10px",
                    height: "100px", width: "150px",
                    border: " 1px solid #ccc"
                }}>
                    <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                        src={`${import.meta.env.VITE_BACKEND_URL}/images/avatar/${dataDetail.avatar}`} />
                </div>
                <div>
                    <label htmlFor="btnUpload"
                        style={{
                            display: "block",
                            width: "fit-content",
                            marginTop: "15px",
                            padding: "5px 10px", background: "red",
                            borderRadius: "5px",
                            color: "white",
                            cursor: "pointer"

                        }}

                    >Upload Avatar</label>
                    <input type="file" hidden id="btnUpload"
                        // onChange={handelOnChangeFile}
                        onChange={(event) => handelOnChangeFile(event)}

                    />
                </div>

                {preview &&
                    <>
                        <div style={{
                            marginTop: "10px",
                            height: "100px", width: "150px",
                            border: " 1px solid #ccc"
                        }}>
                            <img style={{ height: "100%", width: "100%", objectFit: "contain" }}
                                src={preview}

                            />
                        </div>
                        <Button type='primary'
                            onClick={() => handleUpdateUserAvatar()}>
                            Save
                        </Button>
                    </>
                }
            </>
                :
                <>
                    <p>Khong co du lieeu</p>
                </>
            }
        </Drawer>
    )
}
export default ViewUserDetail