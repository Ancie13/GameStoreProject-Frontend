const API = "http://127.0.0.1:8000"

export async function getGames() {
    const res = await fetch(`${API}/games/`)
    return res.json()
}

export async function getGame(id:number) {
    const res = await fetch(`${API}/games/${id}/`)
    return res.json()
}

export async function login(data:any) {
    const res = await fetch(`${API}/users/login/`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    })
    
    if (data.access) {
        localStorage.setItem("accessToken", data.access);
        localStorage.setItem("refreshToken", data.refresh);
    }
    return res.json()
}

export async function register(data:any) {
    const res = await fetch(`${API}/users/register/`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(data)
    })
    console.log(res)
    return res.json()
}

export async function buyGame(data: any) {
    const token = localStorage.getItem("token");

    const res = await fetch("http://127.0.0.1:8000/games/buy/", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(data)
    });

    return await res.json();
}

export async function getLibrary() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://127.0.0.1:8000/users/library/", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    return res.json();
}

export async function getProfile() {
    const token = localStorage.getItem("token");

    const res = await fetch("http://127.0.0.1:8000/users/profile/", {
        headers: {
            "Authorization": `Bearer ${token}`
        }
    });

    return res.json();
}

export async function updateProfile(data: any) {
    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("username", data.username);
    formData.append("email", data.email);

    if (data.password) {
        formData.append("password", data.password);
    }

    if (data.image) {
        formData.append("image", data.image);
    }

    const res = await fetch("http://127.0.0.1:8000/users/profile/update/", {
        method: "PUT",
        headers: {
            Authorization: `Bearer ${token}`
        },
        body: formData
    });

    return res.json();
}
