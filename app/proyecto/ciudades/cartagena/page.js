import PageHeader from '@/components/PageHeader';
import ImageWrapper from '@/components/ImageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CartagenaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-teal-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Cartagena" 
          subtitulo="La Heroica - Patrimonio de la Humanidad" 
        />
        
        <div className="mb-8">
          <ImageWrapper>
            <img 
              src="/images/Cartagena.png" 
              alt="Cartagena" 
              className="w-full h-64 object-cover"
            />
          </ImageWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-cyan-200">
            <CardHeader>
              <CardTitle className="text-cyan-700">Información General</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Población:</strong> 1.1 millones de habitantes</p>
              <p><strong>Altura:</strong> 2 msnm</p>
              <p><strong>Departamento:</strong> Bolívar</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-cyan-200">
            <CardHeader>
              <CardTitle className="text-cyan-700">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Ciudad amurallada frente al Mar Caribe, famosa por su arquitectura 
              colonial bien conservada, playas paradisíacas y vibrante cultura. 
              Destino turístico por excelencia de Colombia.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-cyan-200">
            <CardHeader>
              <CardTitle className="text-cyan-700">Ciudad Amurallada</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Centro histórico declarado Patrimonio de la Humanidad por la UNESCO. 
              Calles empedradas, balcones floridos, plazas coloniales y fortificaciones 
              que cuentan 500 años de historia.</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-cyan-200">
            <CardHeader>
              <CardTitle className="text-cyan-700">Castillo San Felipe</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Fortaleza española del siglo XVII, la más grande construida 
              en América. Laberinto de túneles y bóvedas que protegía la ciudad 
              de ataques piratas.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-cyan-600 hover:bg-cyan-700">
              Volver a Ciudades
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
