import Link from "next/link";
import { notFound } from "next/navigation";
import Affiche from "@/components/affiche";
import { apiLivres } from "@/lib/api";
import { requireUser } from "@/lib/auth";
export default async function DetailLivre({ params }) {
    const session = await requireUser();
    const { livreId } = await params;
    let livre;
    try {
        livre = await apiLivres.parId(livreId, session.apiToken);
    } catch (e) {
        if (e.status === 404) notFound(); // affiche not-found.js
        throw e;
    }
    return (
        <div className="row g-4">
            <div className="col-md-4">
                <Affiche src={livre.image} alt={livre.titre} />
            </div>
            <div className="col-md-8">
                <h1 className="h3">{livre.titre}</h1>
                <p className="text-secondary">
                    {livre.auteur?.prenom} {livre.auteur?.nom} –

                    {livre.editeur}, {livre.annee}

                </p>
                <p>{livre.description}</p>
                <Link href="/livres" className="btn btn-outline-dark">Retour

                    au catalogue</Link>
            </div>
        </div>
    );
}