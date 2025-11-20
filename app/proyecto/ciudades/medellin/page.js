import PageHeader from '@/components/PageHeader';
import ImageWrapper from '@/components/ImageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function MedellinPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Medellín" 
          subtitulo="La Ciudad de la Eterna Primavera" 
        />
        
        <div className="mb-8">
          <ImageWrapper>
            <img 
              src="/images/Medellin.png" 
              alt="Medellín" 
              className="w-full h-64 object-cover"
            />
          </ImageWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Información General</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Población:</strong> 2.5 millones de habitantes</p>
              <p><strong>Altura:</strong> 1.495 msnm</p>
              <p><strong>Departamento:</strong> Antioquia</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Medellín es conocida por su clima primaveral durante todo el año. 
              Es un centro económico e industrial de Colombia, famosa por su innovación, 
              cultura y transformación social.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Atractivo Turístico 1: Parque Arví</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Reserva ecoturística con más de 16,000 hectáreas de bosque. 
              Ofrece senderos ecológicos, ciclovías y miradores espectaculares. 
              Se accede por el metrocable, una experiencia única.</p>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Atractivo Turístico 2: Plaza Botero</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Exhibición al aire libre de 23 esculturas monumentales donadas 
              por el maestro Fernando Botero. Ubicada frente al Museo de Antioquia, 
              es un ícono cultural de la ciudad.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-green-600 hover:bg-green-700">
              Volver a Ciudades
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
