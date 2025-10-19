import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const RequireAuth = ({ children }) => {
    const navigate = useNavigate();

    const isLoggedIn = localStorage.getItem("isLoggedIn");

    useEffect(() => {
        if (isLoggedIn !== "true") {
            navigate("/login");
        }
    }, [navigate]);

    if (isLoggedIn !== "true")
        return null;

    return children;
};

export default RequireAuth;
