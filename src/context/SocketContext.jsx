import { useState } from "react";
import { createContext,useContext } from "react";
import { useAuthContext } from "./AuthContext";
import { useEffect } from "react";
import {io} from "socket.io-client"
import { API_URL } from "../config/api";
export const SocketContext = createContext();

export const useSocketContext = () => {
	return useContext(SocketContext);
};

export const SocketContextProvider = ({children}) => {
    const [socket, setSocket] = useState(null);
    const [onlineUsers, setOnlineUsers] = useState(null);
    const {authUser} = useAuthContext();

    useEffect(() => {
        if(authUser){
            const socket = io(API_URL,{
                query : {
                    userId : authUser._id
                }
            });
            setSocket(socket);
            socket.on("getOnlineUsers", users => {
                setOnlineUsers(users)
            })

            return () => socket.close();
        }
        else{
            if (socket){
                socket.close();
                setSocket(null);
            }
            
        }
    },[authUser])

    return <SocketContext.Provider value = {{socket, setSocket, onlineUsers, setOnlineUsers}}>
        {children}
    </SocketContext.Provider>
}
