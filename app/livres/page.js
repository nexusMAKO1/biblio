import ApiHorsService from "@/components/apiHorsService";
import CarteLivre from "@/components/carteLivre";
import { ApiError, apiLivres } from "@/lib/api";
import { requireUser } from "@/lib/auth";
const TRIS = {
    titre: (a, b) => a.titre.localeCompare(b.titre),
    auteur: (a, b) => (a.auteur?.nom ?? "").localeCompare(b.auteur?.nom ??
        ""),
    annee: (a, b) => a.annee - b.annee,
};
export default async function Livres({ searchParams }) {
    const session = await requireUser();
    const { de, a, tri } = await searchParams;
    let livres;
    try {
        livres = await apiLivres.tous(session.apiToken);
    } catch (e) {
        if (e instanceof ApiError) return <ApiHorsService message={e.message}

        />;

        throw e;
    }
    if (de) livres = livres.filter((l) => l.annee >= Number(de));
    if (a) livres = livres.filter((l) => l.annee <= Number(a));
    if (TRIS[tri]) livres = livres.toSorted(TRIS[tri]);
    return (
        <>
            <h1 className="h4 mb-3">Catalogue</h1>
            {/* Formulaire GET : les filtres deviennent ?de=...&a=...&tri=... dans

l'URL */}

            <form className="row g-2 align-items-end mb-4">
                <div className="col-6 col-md-2">
                    <label className="form-label" htmlFor="de">De</label>
                    <input className="form-control" type="number" id="de"

                        name="de" defaultValue={de} />

                </div>
                <div className="col-6 col-md-2">
                    <label className="form-label" htmlFor="a">À</label>
                    <input className="form-control" type="number" id="a"

                        name="a" defaultValue={a} />
                </div>
                <div className="col-8 col-md-3">
                    <label className="form-label" htmlFor="tri">Trier

                        par</label>

                    <select className="form-select" id="tri" name="tri"

                        defaultValue={tri ?? ""}>

                        <option value="">—</option>
                        <option value="titre">Titre</option>
                        <option value="auteur">Auteur</option>
                        <option value="annee">Année</option>
                    </select>
                </div>
                <div className="col-4 col-md-2">
                    <button className="btn btn-dark w-100">Appliquer</button>
                </div>
            </form>
            {livres.length === 0 ? (
                <p className="text-secondary">Aucun livre sur cette période.

                </p>

            ) : (
                <div className="row g-3">
                    {livres.map((livre) => <CarteLivre key={livre.id} livre=

                        {livre} />)}

                </div>
            )}
        </>
    );
}