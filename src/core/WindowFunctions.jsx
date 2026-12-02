import { getCurrentWindow } from '@tauri-apps/api/window';

const appWindow = getCurrentWindow();

export function CloseWindow(e) {
    e.preventDefault();
    appWindow.close()
        .catch((e) => console.error("Close Window fehlgeschlagen: ", e))
}

export function MinimizeWindow(e) {
    e.preventDefault();
    appWindow.minimize()
        .catch((e) => console.error("Minimize Window fehlgeschlagen: ", e))
}

export function FullsizeWindow(e) {
    e.preventDefault();
    appWindow.toggleMaximize()
        .catch((e) => console.error("Minimize Window fehlgeschlagen: ", e))
}