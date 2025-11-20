import CityCard from '@/components/CityCard';
import GridContainer from '@/components/GridContainer';
import PageHeader from '@/components/PageHeader';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

const ciudades = [
  {
    nombre: "Medellín",
    imagen: "/images/Medellin.png",
    enlace: "/proyecto/ciudades/medellin"
  },
  {
    nombre: "Bogotá",
    imagen: "/images/Bogota.png",
    enlace: "/proyecto/ciudades/bogota"
  },
  {
    nombre: "Cali",
    imagen: "/images/Cali.png",
    enlace: "/proyecto/ciudades/cali"
  },
  {
    nombre: "Cartagena",
    imagen: "/images/Cartagena.png",
    enlace: "/proyecto/ciudades/cartagena"
  },
  {
    nombre: "Bucaramanga",
    imagen: "/images/Bucaramanga.png",
    enlace: "/proyecto/ciudades/bucaramanga"
  },
  {
    nombre: "Pereira",
    imagen: "/images/Pereira.png",
    enlace: "/proyecto/ciudades/pereira"
  }
];

export default function CiudadesPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <PageHeader 
          titulo="Ciudades de Colombia" 
          subtitulo="Descubre los destinos más increíbles" 
        />
        
        <GridContainer>
          {ciudades.map((ciudad) => (
            <CityCard
              key={ciudad.nombre}
              nombre={ciudad.nombre}
              imagen={ciudad.imagen}
              enlace={ciudad.enlace}
            />
          ))}
        </GridContainer>

        <div className="mt-8 text-center">
          <Link href="/proyecto">
            <Button variant="outline">
              Volver al Inicio
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
