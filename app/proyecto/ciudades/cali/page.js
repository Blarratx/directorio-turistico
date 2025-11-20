import PageHeader from '@/components/PageHeader';
import ImageWrapper from '@/components/ImageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function CaliPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-orange-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Cali" 
          subtitulo="La Sucursal del Cielo" 
        />
        
        <div className="mb-8">
          <ImageWrapper>
            <img 
              src="/images/Cali.png" 
              alt="Cali" 
              className="w-full h-64 object-cover"
            />
          </ImageWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-700">Información General</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Población:</strong> 2.2 millones de habitantes</p>
              <p><strong>Altura:</strong> 1.018 msnm</p>
              <p><strong>Departamento:</strong> Valle del Cauca</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-700">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Conocida mundialmente como la capital de la salsa. Ciudad cálida 
              y festiva con una rica cultura musical y gastronómica. Importante 
              centro deportivo y económico del suroccidente colombiano.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-700">Cristo Rey</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Monumento de 26 metros de altura en la cima de los Cerros 
              de los Cristales. Ofrece vistas panorámicas del Valle del Cauca. 
              Símbolo religioso y turístico de la ciudad.</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-orange-200">
            <CardHeader>
              <CardTitle className="text-orange-700">Zoológico de Cali</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Uno de los zoológicos más importantes de Latinoamérica con 
              más de 1,200 animales de 180 especies. Destaca por sus programas 
              de conservación de fauna colombiana.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-orange-600 hover:bg-orange-700">
              Volver a Ciudades
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
