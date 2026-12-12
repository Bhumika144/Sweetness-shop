
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/LogoutButton.css";

function LogoutButton() {
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/", { replace: true });
    };

    return (
        <button
            type="button"
            onClick={handleLogout}
            className="logout-button"
        >
            Logout
        </button>
    );
}

export default LogoutButton;
