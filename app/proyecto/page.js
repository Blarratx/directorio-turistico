import PageHeader from '@/components/PageHeader';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function ProyectoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Directorio Turístico Interactivo" 
          subtitulo="Explora las maravillas de Colombia" 
        />
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Bienvenido al Directorio Turístico</CardTitle>
            <CardDescription>
              Un proyecto desarrollado con Next.js, TailwindCSS y shadcn/ui
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700">
              Este proyecto muestra información turística de 6 ciudades principales de Colombia, 
              con páginas estáticas, rutas dinámicas y estilos personalizados para cada destino.
            </p>
          </CardContent>
        </Card>

        <div className="flex gap-4 justify-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Ver Ciudades
            </Button>
          </Link>
          <Link href="/proyecto/contacto">
            <Button variant="outline">
              Contacto
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
