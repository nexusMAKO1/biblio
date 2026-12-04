import Link from "next/link";
export default function LivreIntrouvable() {
    return (
        <div className="text-center py-5">
            <h1 className="h4">Livre introuvable</h1>
            <p className="text-secondary">Aucun livre ne correspond à cet

                identifiant.</p>

            <Link href="/livres" className="btn btn-outline-dark">Retour au

                catalogue</Link>
        </div>
    );
}