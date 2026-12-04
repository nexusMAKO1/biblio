import Link from "next/link";
import Affiche from "@/components/affiche";
export default function CarteLivre({ livre }) {
    return (
        <div className="col-6 col-md-3">
            <article className="card h-100">
                <Link href={`/livres/${livre.id}`}>
                    <Affiche src={livre.image} alt={livre.titre} />
                </Link>
                <div className="card-body d-flex flex-column">
                    <h6>{livre.titre}</h6>
                    <p className="text-secondary small">
                        {livre.auteur?.prenom} {livre.auteur?.nom} –

                        {livre.annee}

                    </p>
                </div>
            </article>
        </div>
    );
}