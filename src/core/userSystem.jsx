import { appOSVersion } from "./appDefaults";
export const detectUserSystem = () => {
    const platform = navigator.platform.toLowerCase();
    if (platform.indexOf("win") !== -1) {
        return "Windows";
    } else if (platform.indexOf("mac") !== -1) {
        return "Mac OS";
    } else if (platform.indexOf("linux") !== -1) {
        return "Linux";
    } else if (platform.indexOf("x11") !== -1) {
        return "Unix";
    } else {
        return "OS Unknown";
    }
}

export const checkOSAndAppVersion = () => {
    return detectUserSystem() === appOSVersion 
}
export const userSystem = detectUserSystem();