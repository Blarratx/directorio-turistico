import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export async function generateStaticParams() {
  return [
    { nombre: 'ejemplo' },
    { nombre: 'test' },
    { nombre: 'demo' }
  ];
}

// SOLO ESTOS 2 CAMBIOS SON ESENCIALES:
export default async function CiudadDinamicaPage({ params }) { // ← agregar async
  const { nombre } = await params; // ← agregar await

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-slate-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center text-gray-900 mb-8">
          Ciudad: {nombre}
        </h1>
        
        {/* El resto de tu código igual */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Página Dinámica</CardTitle>
            <CardDescription>
              Esta es una demostración de rutas dinámicas en Next.js
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Estás viendo la página dinámica para la ciudad: <strong>{nombre}</strong>
            </p>
            <p className="text-gray-600">
              Esta página se genera automáticamente basada en el parámetro de la URL. 
              No contiene información real, solo demuestra el funcionamiento de las rutas dinámicas.
            </p>
          </CardContent>
        </Card>

        <div className="text-center space-y-4">
          <div>
            <Link href="/proyecto/ciudades">
              <Button className="bg-gray-600 hover:bg-gray-700">
                Volver a Lista de Ciudades
              </Button>
            </Link>
          </div>
          <div>
            <Link href="/proyecto">
              <Button variant="outline">
                Ir al Inicio del Proyecto
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}