/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {

    const [token, setToken] = useState(localStorage.getItem("token"));
    const [user, setUser] = useState();
    const [services, setServices] = useState();
    const authorizationToken = `Bearer ${token}`;


    const storeTokenInLS = (serverToken) => {
        setToken(serverToken);
        return localStorage.setItem("token", serverToken);
    };

    let isLoggedIn = !!token;

    //tackling the logout functionality
     const LogoutUser = () => {
        setToken("");
        return localStorage.removeItem("token");
     };

     //Authentication -to get the currently logged in user

     const userAuthentication = async () => {
        try {
              const response = await fetch("http://localhost:5000/api/auth/user",
                {
                    method: "GET",
                    headers : {
                        Authorization : authorizationToken,
                    }
                }
              );  

              if(response.ok){
                const data = await response.json();
                console.log("Authenticated user data:", data.userData);
                setUser(data.userData);

              }
        } catch (error) {
            console.error("Error in user authentication:", error);
        }
     };


     //to fetch the services data
     const getServices= async () => {
        try {
            const response = await fetch("http://localhost:5000/api/data/service", {
                method: "GET",
            });
            if(response.ok){
                const data = await response.json();
                console.log("Fetched services data:", data.msg);
                setServices(data.msg);
            }
        } catch (error) {
            console.error("Error fetching services:", error);
        }
     }

     useEffect(() => {
        getServices();
        userAuthentication();
     }, [])
    return <AuthContext.Provider value = {{isLoggedIn,storeTokenInLS,LogoutUser, user, services, authorizationToken}}>
        {children}
    </AuthContext.Provider>
}

export const useAuth = () => {
    const authContextValue = useContext(AuthContext);
    if (!authContextValue) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return authContextValue;
}