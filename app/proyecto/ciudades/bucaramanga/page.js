import PageHeader from '@/components/PageHeader';
import ImageWrapper from '@/components/ImageWrapper';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function BucaramangaPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-rose-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <PageHeader 
          titulo="Bucaramanga" 
          subtitulo="La Ciudad Bonita" 
        />
        
        <div className="mb-8">
          <ImageWrapper>
            <img 
              src="/images/Bucaramanga.png" 
              alt="Bucaramanga" 
              className="w-full h-64 object-cover"
            />
          </ImageWrapper>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="text-pink-700">Información General</CardTitle>
            </CardHeader>
            <CardContent>
              <p><strong>Población:</strong> 1.2 millones de habitantes</p>
              <p><strong>Altura:</strong> 959 msnm</p>
              <p><strong>Departamento:</strong> Santander</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="text-pink-700">Descripción</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Conocida por su agradable clima y paisajes montañosos. Importante 
              centro comercial e industrial del nororiente colombiano. Famosa por 
              su parques, gastronomía santandereana y gente amable.</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="text-pink-700">Parque del Agua</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Moderno parque con espectáculos de agua, luz y sonido. 
              Atractivo familiar con juegos interactivos, fuentes danzantes 
              y espacios para recreación y deporte.</p>
            </CardContent>
          </Card>

          <Card className="bg-white border-pink-200">
            <CardHeader>
              <CardTitle className="text-pink-700">Mesa de los Santos</CardTitle>
            </CardHeader>
            <CardContent>
              <p>Mirador natural con impresionantes vistas del Cañón del Chicamocha. 
              Zona de parapente y ecoturismo. Famosa por sus atardeceres y 
              paisajes andinos.</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Link href="/proyecto/ciudades">
            <Button className="bg-pink-600 hover:bg-pink-700">
              Volver a Ciudades
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
