// DeNoise: thay cho @remotion/google-fonts trong các component remocn đã copy.
// Video dùng font của web (Archivo, Plex Mono) nạp sẵn từ public/fonts, nên render không cần mạng.
const ready = () => (typeof document === "undefined" ? Promise.resolve() : document.fonts.ready.then(() => undefined));
export const localSans = { fontFamily: "Archivo, sans-serif", waitUntilDone: ready };
export const localMono = { fontFamily: "Plex, monospace", waitUntilDone: ready };
