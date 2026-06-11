import { useEffect, useState } from 'react'
import axios from 'axios'
import { useSocketContext } from '../context/SocketContext'
import { useAuthContext } from '../context/AuthContext'
import { API_URL } from '../config/api'
import { getAuthHeaders } from '../config/authHeaders'

function UseGetUser() {
    const [user, setUser] = useState([])
    const { socket, onlineUsers } = useSocketContext();
    const { authUser } = useAuthContext();

    const getUsers = () => {
        axios.defaults.withCredentials = true;
        return axios.get(`${API_URL}/api/chats`, {
            headers: getAuthHeaders(authUser),
        })
            .then(response => {
                setUser(Array.isArray(response.data) ? response.data : []);
            })
            .catch(error => {
                console.log(error);
                setUser([]);
            });
    };

    useEffect( () => {
        getUsers();
    }, [])

    useEffect(() => {
        if (!socket) return;

        const handleNewUser = (newUser) => {
            setUser((currentUsers) => {
                const isCurrentUser = newUser._id === authUser?._id;
                const alreadyExists = currentUsers.some((existingUser) => existingUser._id === newUser._id);

                if (isCurrentUser || alreadyExists) {
                    return currentUsers;
                }

                return [...currentUsers, newUser];
            });

            getUsers();
        };

        socket.on("newUser", handleNewUser);

        return () => {
            socket.off("newUser", handleNewUser);
        };
    }, [socket, authUser?._id]);

    useEffect(() => {
        if (onlineUsers) {
            getUsers();
        }
    }, [onlineUsers]);

    return {user}
}

export default UseGetUser
