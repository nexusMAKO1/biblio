// Sans ça, l'utilisateur ne voit qu'une page d'erreur générique.
export default function ApiHorsService({ message }) {
    return (
        <div className="alert alert-warning">
            <p className="mb-1 fw-semibold">Le catalogue est momentanément

                indisponible.</p>

            <p className="mb-0 small">{message}</p>
        </div>
    );
}