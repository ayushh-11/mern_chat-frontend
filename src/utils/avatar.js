import maleAvatar from "../../assets/male-avatar.png";
import femaleAvatar from "../../assets/female-avatar.png";

export const createAvatar = ({ gender }) => {
    return gender === "female" ? femaleAvatar : maleAvatar;
};

export const getAvatarSrc = (user) => {
    return createAvatar({
        gender: user?.gender,
    });
};
