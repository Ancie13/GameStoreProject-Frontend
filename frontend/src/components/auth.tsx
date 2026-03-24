let currentUser: any = null;

export function setToken(newToken: string) {
    localStorage.setItem("token", newToken);
}

export function getToken() {
    return localStorage.getItem("token");
}

export function logout() {
    currentUser = null;
    localStorage.removeItem("token");
    window.location.href = "/login";
}

export function isAuthenticated() {
    return !!localStorage.getItem("token");
}
export async function fetchUser() {
    const token = getToken();

    console.log("TOKEN:", token);

    const res = await fetch("http://127.0.0.1:8000/users/profile/", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    if (!res.ok) throw new Error("Unauthorized");

    const data = await res.json();
    currentUser = data;

    return data;
}

export function getUser() {
    return currentUser;
}
