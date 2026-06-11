export const getAuthHeaders = (authUser) => {
    const user = authUser || JSON.parse(localStorage.getItem("chat-user") || "null");

    return user?._id ? { "x-user-id": user._id } : {};
};
