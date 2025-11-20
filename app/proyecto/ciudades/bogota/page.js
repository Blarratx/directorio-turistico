import PageHeader from '@/components/PageHeader';
import ImageWrapper from '@/components/ImageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BogotaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-sky-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Bogotá" 
          subtitulo="La Atenas Suramericana" 
        />
        
        <div className="mb-8">
          <ImageWrapper>
            <img 
              src="/images/Bogota.png" 
              alt="Bogotá" 
              className="w-full h-64 object-cover"
            />
          </ImageWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-700">Información General</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Población:</strong> 7.4 millones de habitantes</p>
              <p><strong>Altura:</strong> 2.640 msnm</p>
              <p><strong>Departamento:</strong> Cundinamarca</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-700">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Capital de Colombia, centro político, económico y cultural del país. 
              Combina modernos rascacielos con arquitectura colonial en el centro histórico. 
              Ofrece una vibrante vida cultural y gastronómica.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-700">Monserrate</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Cerro emblemático de la ciudad con 3,152 msnm. Se accede por teleférico 
              o funicular hasta la cima donde hay una iglesia y miradores con vistas 
              panorámicas de toda Bogotá.</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-700">Museo del Oro</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Contiene la colección de orfebrería prehispánica más grande del mundo 
              con más de 34,000 piezas de oro. Exhibe la historia y cultura de los 
              pueblos indígenas colombianos.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Volver a Ciudades
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
