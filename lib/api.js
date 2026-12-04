const BASE = (process.env.API_URL ?? "http://localhost:3001").replace(/\/+$/, "");
export class ApiError extends Error {
    constructor(message, status) {
        super(message);
        this.status = status;
    }
}
async function appel(chemin, { methode = "GET", corps, token } = {}) {
    let reponse;
    try {
        reponse = await fetch(BASE + chemin, {
            method: methode,
            headers: {
                ...(corps !== undefined && {
                    "Content-Type":

                        "application/json"
                }),

                ...(token && { Authorization: `Bearer ${token}` }),
            },
            body: corps !== undefined ? JSON.stringify(corps) : undefined,
            cache: "no-store", // données toujours fraîches
        });
    } catch {
        throw new ApiError("L'API est injoignable (" + BASE + ").", 0);
    }
    // Certaines réponses (DELETE) peuvent avoir un corps vide.
    const texte = await reponse.text();
    let donnees = null;
    try {
        donnees = texte ? JSON.parse(texte) : null;
    } catch {
        donnees = texte;
    }
    if (!reponse.ok) {
        // NestJS renvoie { statusCode, message, error } ; message peut être un tableau.

        const brut = donnees?.message ?? donnees?.error ??

            reponse.statusText;

        const message = Array.isArray(brut) ? brut.join(" ") : String(brut);
        throw new ApiError(message, reponse.status);
    }
    return donnees;
}
export const apiAuth = {
    // signup ne renvoie pas de jeton : l'utilisateur se connecte ensuite.
    inscription: (corps) => appel("/auth/signup", {
        methode: "POST", corps
    }),
    connexion: (corps) => appel("/auth/signin", { methode: "POST", corps }),
};
export const apiLivres = {
    tous: (token) => appel("/books/all", { token }),
    parId: (id, token) => appel(`/books/all/${id}`, { token }),
    creer: (livre, token) => appel("/books/add", {
        methode: "POST", corps:
            livre, token
    }),
    modifier: (id, livre, token) => appel(`/books/edit/${id}`, {
        methode:
            "PATCH", corps: livre, token
    }),
    supprimer: (id, token) => appel(`/books/delete/${id}`, {
        methode:
            "DELETE", token
    }),
};
