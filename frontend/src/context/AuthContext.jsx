import { createContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {

    const [user, setUser] = useState(() => {

        const saved = localStorage.getItem("user");

        return saved ? JSON.parse(saved) : null;

    });

    const login = (user, token) => {

        localStorage.setItem("token", token);

        localStorage.setItem(

            "user",

            JSON.stringify(user)

        );

        setUser(user);

    };

    const logout = () => {

        localStorage.removeItem("token");

        localStorage.removeItem("user");

        setUser(null);

    };

    return (

        <AuthContext.Provider

            value={{

                user,

                login,

                logout

            }}

        >

            {children}

        </AuthContext.Provider>

    );

}