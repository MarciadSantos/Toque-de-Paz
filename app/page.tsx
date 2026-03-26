import React from "react";
import { Card, CardContent } from "@/app/components/ui/card";
import { Button } from "@/app/components/ui/button";
import { Phone, BookOpen, Heart, ShoppingCart } from "lucide-react";

export default function ToqueDePazSite() {
  const whatsappLink = "https://wa.me/5592999999999?text=Ol%C3%A1%2C%20quero%20agendar%20uma%20sess%C3%A3o%20no%20Toque%20de%20Paz";

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white p-6">
      {/* HEADER */}
      <header className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-green-800">Toque de Paz</h1>
        <Button asChild>
          <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Agendar</a>
        </Button>
      </header>

      {/* HERO */}
      <section className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">
          Equilíbrio, Paz e Bem-estar para sua Vida
        </h2>
        <p className="text-gray-600 mb-6 max-w-xl mx-auto">
          Conteúdos que acalmam sua mente, fortalecem sua fé e cuidam do seu corpo.
        </p>
        <Button asChild>
          <a href="#blog">Ver Conteúdos</a>
        </Button>
      </section>

      {/* SERVIÇOS */}
      <section className="grid md:grid-cols-3 gap-6 mb-12">
        <Card>
          <CardContent className="p-4">
            <Heart className="mb-2 text-green-600" />
            <h3 className="font-semibold text-lg">Massagem Relaxante</h3>
            <p className="text-gray-500 mb-3">
              Alívio do estresse e renovação das energias.
            </p>
            <Button asChild>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer">Agendar</a>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <BookOpen className="mb-2 text-green-600" />
            <h3 className="font-semibold text-lg">Blog Inspirador</h3>
            <p className="text-gray-500">
              Mensagens, dicas e reflexões para sua paz emocional.
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <ShoppingCart className="mb-2 text-green-600" />
            <h3 className="font-semibold text-lg">E-books &amp; Cursos</h3>
            <p className="text-gray-500">
              Aprenda técnicas de relaxamento e crescimento pessoal.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* BLOG */}
      <section id="blog" className="mb-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Últimos Conteúdos</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3].map((post) => (
            <Card key={post}>
              <CardContent className="p-4">
                <h3 className="font-semibold">
                  Como Encontrar Paz em Meio ao Caos
                </h3>
                <p className="text-gray-500 text-sm">
                  Descubra práticas simples para acalmar sua mente.
                </p>
                <Button variant="link">Ler mais</Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA PRODUTOS */}
      <section className="text-center mb-12">
        <h2 className="text-2xl font-bold mb-4">
          Quer aprofundar seu conhecimento?
        </h2>
        <p className="text-gray-600 mb-6">
          Baixe nossos e-books e participe dos cursos exclusivos.
        </p>
        <Button>Ver Produtos</Button>
      </section>

      {/* WHATSAPP FIXO */}
      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 bg-green-600 text-white p-4 rounded-full shadow-lg hover:bg-green-700 transition-colors"
      >
        <Phone />
      </a>

      {/* FOOTER */}
      <footer className="text-center text-gray-500 mt-10">
        © 2026 Toque de Paz. Todos os direitos reservados.
      </footer>
    </div>
  );
}
