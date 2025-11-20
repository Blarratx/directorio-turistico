import SectionTitle from '@/components/SectionTitle';
import PageHeader from '@/components/PageHeader';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function ContactoPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-purple-100 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <PageHeader 
          titulo="Contáctanos" 
          subtitulo="¿Tienes preguntas sobre nuestro directorio turístico?" 
        />
        
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Formulario de Contacto</CardTitle>
            <CardDescription>
              Completa el formulario y nos pondremos en contacto contigo
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo
              </label>
              <Input placeholder="Ingresa tu nombre" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Correo electrónico
              </label>
              <Input type="email" placeholder="tu@email.com" />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Mensaje
              </label>
              <Textarea placeholder="Escribe tu mensaje aquí..." rows={5} />
            </div>
            
            <Button className="w-full bg-indigo-600 hover:bg-indigo-700">
              Enviar Mensaje
            </Button>
          </CardContent>
        </Card>

        <div className="text-center">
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
