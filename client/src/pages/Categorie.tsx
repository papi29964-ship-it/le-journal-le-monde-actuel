export default function Categories() {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Catégories</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="p-4 border rounded shadow">
                    <h2 className="text-xl font-semibold">Politique</h2>
                    <p className="mt-2">Actualités politiques nationales et internationales</p>
                </div>
                <div className="p-4 border rounded shadow">
                    <h2 className="text-xl font-semibold">Économie</h2>
                    <p className="mt-2">Analyses économiques et financières</p>
                </div>
                <div className="p-4 border rounded shadow">
                    <h2 className="text-xl font-semibold">Culture</h2>
                    <p className="mt-2">Art, littérature et événements culturels</p>
                </div>
            </div>
        </div>
    );
}
