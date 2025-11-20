import PageHeader from '@/components/PageHeader';
import ImageWrapper from '@/components/ImageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function PereiraPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 to-purple-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Pereira" 
          subtitulo="La Querendona, Trasnochadora y Morena" 
        />
        
        <div className="mb-8">
          <ImageWrapper>
            <img 
              src="/images/Pereira.png" 
              alt="Pereira" 
              className="w-full h-64 object-cover"
            />
          </ImageWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-violet-200">
            <CardHeader>
              <CardTitle className="text-violet-700">Información General</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Población:</strong> 1.0 millones de habitantes</p>
              <p><strong>Altura:</strong> 1.411 msnm</p>
              <p><strong>Departamento:</strong> Risaralda</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-violet-200">
            <CardHeader>
              <CardTitle className="text-violet-700">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Capital del departamento de Risaralda en el corazón del Eje Cafetero. 
              Ciudad comercial y universitaria con rica cultura cafetera. 
              Puerta de entrada al Parque Nacional del Café.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-violet-200">
            <CardHeader>
              <CardTitle className="text-violet-700">Bolívar Desnudo</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Icono de la ciudad, estatua del Libertador Simón Bolívar 
              sin su tradicional uniforme. Ubicada en la Plaza de Bolívar, 
              representa la transparencia y humildad del pueblo pereirano.</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-violet-200">
            <CardHeader>
              <CardTitle className="text-violet-700">Parque del Café</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Parque temático dedicado a la cultura cafetera colombiana. 
              Shows folclóricos, museo del café, atracciones mecánicas y 
              recorridos por cultivos de café en el corazón del Eje Cafetero.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-violet-600 hover:bg-violet-700">
              Volver a Ciudades
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
