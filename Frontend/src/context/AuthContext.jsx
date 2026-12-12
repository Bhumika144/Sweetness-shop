
import {
    createContext,
    useContext,
    useEffect,
    useState,
} from "react";

import {
    loginUser,
    registerUser,
} from "../services/authService";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [token, setToken] = useState(() => {
        return localStorage.getItem("token");
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setLoading(false);
    }, []);

    const saveAuthData = (authData) => {
        localStorage.setItem("token", authData.token);

        const userData = {
            userId: authData.userId,
            name: authData.name,
            email: authData.email,
            role: authData.role,
        };

        localStorage.setItem("user", JSON.stringify(userData));

        setToken(authData.token);
        setUser(userData);
    };

    const register = async (userData) => {
        const authData = await registerUser(userData);
        saveAuthData(authData);
        return authData;
    };

    const login = async (credentials) => {
        const authData = await loginUser(credentials);
        saveAuthData(authData);
        return authData;
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setToken(null);
        setUser(null);
    };

    const isAuthenticated = Boolean(token && user);

    const value = {
        user,
        token,
        loading,
        isAuthenticated,
        register,
        login,
        logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside an AuthProvider"
        );
    }

    return context;
};
