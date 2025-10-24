import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Layout, message } from 'antd';
import { 
    AuditOutlined,
    MailOutlined,
    UsergroupAddOutlined,
    LoginOutlined,
    AliwangwangOutlined
} from '@ant-design/icons';
import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/auth.context';
import { logoutAPI } from '../../services/api.service';

const { Header: AntHeader } = Layout;

const Header = () => {
    const [current, setCurrent] = useState('');
    const { user, setUser } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const handleLogout = async () => {
        const res = await logoutAPI();
        if (res.data) {
            localStorage.removeItem("access_token")
            setUser({
                email: "",
                phone: "",
                fullName: "",
                role: "",
                avatar: "",
                id: ""
            })
            message.success("Logout thanh cong");
            navigate("/")
        }
    }
    useEffect(() => {
        if (location && location.pathname);
        const allRoutes = ["users", "book"];
        const currentRoute = allRoutes.find(item => `/${item}` === location.pathname);
        if (currentRoute){
            setCurrent(currentRoute);
        }
        else {
            setCurrent("home");
        }
    },[location])
    const onClick = (e) => {
        setCurrent(e.key);
    };

    const items = [
        {
            label: <Link to="/">Home</Link>,
            key: 'home',
            icon: <MailOutlined />,
        },
        {
            label: <Link to="/users">Users</Link>,
            key: 'users',
            icon: <UsergroupAddOutlined />,
        },
        {
            label: <Link to="/books">Books</Link>,
            key: 'books',
            icon: <AuditOutlined />,
        },
        ...(!user.id ? [{
            label: <Link to="/login">Đằng nhập</Link>,
            key: 'login',
            icon: <LoginOutlined />,
        }] : []),
        ...(user.id ? [{
            label: `Welcome ${user.fullName}`,
            key: 'setting',
            icon: <AliwangwangOutlined />,
            children: [

                {
                    label: <span onClick={() => handleLogout()}>Đăng xuất</span>,
                    key: 'logout',
                },
            ],
        }] : []),

    ];

    return (
        <AntHeader
            style={{
                display: 'flex',
                alignItems: 'center',
                backgroundColor: '#fff',
                boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                padding: '0 40px',
            }}
        >
            {/* Logo */}
            <div
                style={{
                    fontWeight: 700,
                    fontSize: 20,
                    marginRight: 40,
                    color: '#1890ff',
                }}
            >
                📚 PO BOOK
            </div>

            {/* Menu */}
            <Menu
                onClick={onClick}
                selectedKeys={[current]}
                mode="horizontal"
                items={items}
                style={{
                    flex: 1,
                    borderBottom: 'none',
                    justifyContent: 'center',
                    fontWeight: 500,
                }}
            />


        </AntHeader>
    );
};

export default Header;
