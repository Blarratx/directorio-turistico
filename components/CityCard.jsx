import Link from 'next/link';

export default function CityCard({ nombre, imagen, enlace }) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      <img src={imagen} alt={nombre} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">{nombre}</h3>
        <Link href={enlace} className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors">
          Ver detalles
        </Link>
      </div>
    </div>
  );
}
