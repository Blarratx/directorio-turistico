import StudentCard from '@/components/StudentCard';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <StudentCard
          nombre="Juan David Bedoya Ruiz"
          programa="Desarrollo y Análisis de Software"
          foto="/images/Gemini_Generated_Image_1vjdp11vjdp11vjd.png"
          presentacion="Soy un apasionado por la ciberseguridad y el hacking ético. Me interesa desarrollar soluciones seguras y aprender sobre protección de sistemas y redes. Busco constantemente mejorar mis habilidades en el análisis de vulnerabilidades y seguridad informática."
        />
        
        <div className="mt-8 text-center">
          <Link href="/proyecto">
            <Button className="bg-blue-600 hover:bg-blue-700">
              Ver Proyecto Turístico
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
