export default function PageHeader({ titulo, subtitulo }) {
  return (
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-gray-900 mb-2">{titulo}</h1>
      <p className="text-xl text-gray-600">{subtitulo}</p>
    </div>
  );
}
