export default function StudentCard({ nombre, programa, foto, presentacion }) {
  return (
    <div className="max-w-md mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="md:flex">
        <div className="md:shrink-0">
          <img 
            className="h-48 w-full object-cover md:h-full md:w-48" 
            src={foto} 
            alt={nombre} 
          />
        </div>
        <div className="p-8">
          <div className="uppercase tracking-wide text-sm text-indigo-500 font-semibold">
            {programa}
          </div>
          <h1 className="block mt-1 text-lg leading-tight font-medium text-black">
            {nombre}
          </h1>
          <p className="mt-2 text-slate-500">{presentacion}</p>
        </div>
      </div>
    </div>
  );
}