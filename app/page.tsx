"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";

const PHONE_DISPLAY = "658 63 72 13";
const PHONE_TEL = "+34658637213";
const WHATSAPP_URL = "https://wa.me/34658637213";
const MAP_URL =
  "https://maps.google.com/?q=C.%20de%20las%20Escombreras%2C%204%2C%2028860%20Paracuellos%20de%20Jarama%2C%20Madrid";
const MAP_EMBED_URL =
  "https://www.google.com/maps?q=C.%20de%20las%20Escombreras%2C%204%2C%2028860%20Paracuellos%20de%20Jarama%2C%20Madrid&output=embed";

const services = [
  {
    icon: "🚗",
    title: "Reparación de carrocería",
    text: "Reparamos golpes, rozaduras y daños de chapa para recuperar el aspecto original del vehículo."
  },
  {
    icon: "🎨",
    title: "Pintura del automovil",
    text: "Trabajos de pintura parcial o completa con acabado cuidado y ajuste de color."
  },
  {
    icon: "🛠️",
    title: "Golpes y abolladuras",
    text: "Solucionamos abolladuras, marcas de aparcamiento y pequenos golpes del dia a dia."
  },
  {
    icon: "✨",
    title: "Pulido y acabados",
    text: "Mejoramos el brillo de la pintura y cuidamos los detalles finales del vehículo."
  },
  {
    icon: "✅",
    title: "Presupuesto previo",
    text: "Valoramos el trabajo necesario y te explicamos las opciones antes de empezar."
  },
  {
    icon: "🔧",
    title: "Montaje de piezas",
    text: "Sustitución y ajuste de paragolpes, aletas, puertas y otros elementos de carrocería."
  },
  {
    icon: "🧰",
    title: "Preparación y lijado",
    text: "Preparamos superficies para conseguir una reparación limpia y duradera."
  },
  {
    icon: "📍",
    title: "Atencion local",
    text: "Taller de chapa y pintura en Paracuellos de Jarama, cerca de conductores de la zona."
  }
];

const faqs = [
  {
    q: "Puedo pedir presupuesto antes de reparar?",
    a: "Sí. Revisamos el daño de carrocería y te explicamos el trabajo necesario antes de empezar."
  },
  {
    q: "Trabajais con cita previa?",
    a: "Sí. Recomendamos pedir cita para organizar mejor el trabajo y reducir esperas."
  },
  {
    q: "Haceis trabajos de pintura?",
    a: "Sí. Realizamos trabajos de pintura parcial, reparación de piezas y acabado de carrocería."
  },
  {
    q: "Puedo llevar el coche por un golpe pequeno?",
    a: "Sí. Revisamos rozaduras, abolladuras y golpes leves para darte una solución ajustada."
  },
  {
    q: "Atendeis coches de cualquier marca?",
    a: "Sí. Trabajamos carrocería y pintura en vehículos de diferentes marcas."
  },
  {
    q: "Puedo contactar por WhatsApp?",
    a: "Sí. Puedes escribirnos para pedir cita o consultar disponibilidad."
  }
];

export default function Home() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();

    if (!name || !phone) {
      setError("Por favor, completa nombre y telefono.");
      setSent(false);
      return;
    }

    setError("");
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <main>
      <header className="sticky top-0 z-30 border-b border-borderSoft bg-white/95 backdrop-blur">
        <div className="section-container flex h-16 items-center justify-between gap-4">
          <a href="#inicio" className="text-sm font-bold text-heading sm:text-base">
            Carrocerías Aguilauto S.L.
          </a>
          <nav className="hidden items-center gap-5 text-sm text-subtext md:flex">
            <a href="#inicio" className="hover:text-heading">Inicio</a>
            <a href="#servicios" className="hover:text-heading">Servicios</a>
            <a href="#opiniones" className="hover:text-heading">Opiniones</a>
            <a href="#contacto" className="hover:text-heading">Contacto</a>
          </nav>
          <a href="#formulario" className="btn-primary px-4 py-2 text-xs sm:text-sm">Pedir cita</a>
        </div>
      </header>

      <section id="inicio" className="section-container py-12 sm:py-16">
        <div className="grid items-center gap-8 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold text-accent">Taller de chapa y pintura en Paracuellos de Jarama</p>
            <h1 className="text-3xl font-bold leading-tight text-heading sm:text-4xl">
              Carrocería y pintura para dejar tu coche como debe estar
            </h1>
            <p className="mt-4 max-w-xl text-base text-subtext">
              Reparación de golpes, pintura, abolladuras y trabajos de carrocería con atención cercana,
              presupuesto claro y experiencia local.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#formulario" className="btn-primary">Pedir cita</a>
              <a href={`tel:${PHONE_TEL}`} className="btn-secondary">Llamar ahora</a>
            </div>
            <ul className="mt-6 grid gap-2 text-sm text-subtext sm:grid-cols-2">
              <li>• Presupuesto claro antes de reparar</li>
              <li>• Especialistas en chapa y pintura</li>
              <li>• Trato cercano y profesional</li>
              <li>• Taller en Paracuellos de Jarama</li>
            </ul>
          </div>
          <div className="card overflow-hidden bg-muted p-0">
            <Image
              src="/hero-real.jpg"
              alt="Mecanicos trabajando en un taller con coche en elevador"
              width={1024}
              height={432}
              priority
              className="h-full min-h-72 w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-muted py-4">
        <div className="section-container grid gap-3 sm:grid-cols-3">
          <a className="btn-secondary" href={`tel:${PHONE_TEL}`}>Llamar</a>
          <a className="btn-secondary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
          <a className="btn-secondary" href={MAP_URL} target="_blank" rel="noreferrer">Cómo llegar</a>
        </div>
      </section>

      <section className="section-container py-14">
        <h2 className="text-2xl font-bold text-heading">Un taller local para reparar la carrocería con confianza</h2>
        <p className="mt-4 max-w-3xl text-subtext">
          En Carrocerías Aguilauto S.L. trabajamos con un trato directo, explicaciones claras y soluciones adaptadas a cada vehículo. Nuestro objetivo es que sepas qué necesita tu coche antes de realizar cualquier reparación de chapa o pintura.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="card"><h3 className="font-semibold text-heading">Presupuesto previo</h3><p className="mt-2 text-sm text-subtext">Te explicamos la reparación antes de empezar.</p></article>
          <article className="card"><h3 className="font-semibold text-heading">Trato cercano</h3><p className="mt-2 text-sm text-subtext">Atención directa y comunicación sencilla.</p></article>
          <article className="card"><h3 className="font-semibold text-heading">Chapa y pintura</h3><p className="mt-2 text-sm text-subtext">Golpes, abolladuras, pintura y acabado de carrocería.</p></article>
          <article className="card"><h3 className="font-semibold text-heading">Compromiso local</h3><p className="mt-2 text-sm text-subtext">Servicio pensado para conductores de Paracuellos y alrededores.</p></article>
        </div>
      </section>

      <section id="servicios" className="bg-muted py-14">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-heading">Servicios de chapa y pintura</h2>
          <p className="mt-3 max-w-2xl text-subtext">Soluciones para reparar, pintar y mejorar la carrocería de tu vehículo en un taller cercano.</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <article key={service.title} className="card">
                <p className="text-2xl">{service.icon}</p>
                <h3 className="mt-3 text-base font-semibold text-heading">{service.title}</h3>
                <p className="mt-2 text-sm text-subtext">{service.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container py-14">
        <h2 className="text-2xl font-bold text-heading">Por qué elegir Carrocerías Aguilauto S.L.</h2>
        <ul className="mt-5 grid gap-3 text-subtext sm:grid-cols-2">
          <li>• Explicamos el trabajo antes de reparar.</li>
          <li>• Damos presupuesto claro para chapa y pintura.</li>
          <li>• Trabajamos con cita para reducir esperas.</li>
          <li>• Atendemos vehículos de diferentes marcas.</li>
          <li>• Cuidamos el acabado final del vehículo.</li>
          <li>• Estamos en Paracuellos de Jarama.</li>
        </ul>
        <a href="#formulario" className="btn-primary mt-6">Solicitar presupuesto</a>
      </section>

      <section className="bg-muted py-14">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-heading">Pide presupuesto en 3 pasos</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="card"><p className="text-sm font-bold text-accent">1</p><h3 className="mt-2 font-semibold text-heading">Contacta con nosotros</h3><p className="mt-2 text-sm text-subtext">Llámanos, escríbenos por WhatsApp o completa el formulario.</p></article>
            <article className="card"><p className="text-sm font-bold text-accent">2</p><h3 className="mt-2 font-semibold text-heading">Valoramos el daño</h3><p className="mt-2 text-sm text-subtext">Revisamos la carrocería y te explicamos las opciones disponibles.</p></article>
            <article className="card"><p className="text-sm font-bold text-accent">3</p><h3 className="mt-2 font-semibold text-heading">Reparamos con tu aprobación</h3><p className="mt-2 text-sm text-subtext">Realizamos el trabajo acordado y te avisamos cuando el coche esté listo.</p></article>
          </div>
        </div>
      </section>

      <section className="section-container py-14">
        <h2 className="text-2xl font-bold text-heading">Trabajos habituales de carrocería</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <article className="card"><h3 className="font-semibold text-heading">Golpes de aparcamiento</h3><p className="mt-2 text-sm text-subtext">Reparación de roces, marcas y abolladuras habituales en ciudad.</p></article>
          <article className="card"><h3 className="font-semibold text-heading">Pintura de piezas</h3><p className="mt-2 text-sm text-subtext">Pintura de paragolpes, aletas, puertas y otros elementos de carrocería.</p></article>
          <article className="card"><h3 className="font-semibold text-heading">Daños por siniestro</h3><p className="mt-2 text-sm text-subtext">Valoración de daños y reparación de carrocería tras un golpe.</p></article>
          <article className="card"><h3 className="font-semibold text-heading">Acabado final</h3><p className="mt-2 text-sm text-subtext">Pulido, ajuste y revisión visual para entregar el vehículo cuidado.</p></article>
        </div>
      </section>

      <section id="opiniones" className="bg-muted py-14">
        <div className="section-container">
          <h2 className="text-2xl font-bold text-heading">Clientes que confían en Aguilauto</h2>
          <p className="mt-2 text-sm text-subtext">Taller valorado en Google con 4,9 estrellas y más de 100 reseñas.</p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="card"><p className="text-amber-500">★★★★★</p><p className="mt-3 text-sm text-subtext">Muy buen trato y trabajo de pintura bien acabado. Me explicaron todo antes de reparar.</p><p className="mt-3 text-sm font-semibold text-heading">Cliente de Aguilauto</p></article>
            <article className="card"><p className="text-amber-500">★★★★★</p><p className="mt-3 text-sm text-subtext">Llevé el coche por un golpe y quedó perfecto. Atención rápida y profesional.</p><p className="mt-3 text-sm font-semibold text-heading">Reseña de Google</p></article>
            <article className="card"><p className="text-amber-500">★★★★★</p><p className="mt-3 text-sm text-subtext">Taller recomendable para chapa y pintura en Paracuellos. Presupuesto claro y buen resultado.</p><p className="mt-3 text-sm font-semibold text-heading">Cliente local</p></article>
          </div>
        </div>
      </section>

      <section id="formulario" className="section-container py-14">
        <h2 className="text-2xl font-bold text-heading">Pide cita o solicita presupuesto</h2>
        <p className="mt-3 max-w-2xl text-subtext">Déjanos tus datos y te contactaremos para valorar la reparación o resolver tu consulta.</p>
        <form onSubmit={onSubmit} className="mt-8 grid gap-4 rounded-xl border border-borderSoft p-5 sm:grid-cols-2">
          <input name="name" placeholder="Nombre" className="rounded-md border border-borderSoft px-3 py-2" />
          <input name="phone" placeholder="Teléfono" className="rounded-md border border-borderSoft px-3 py-2" />
          <input name="email" type="email" placeholder="Email (opcional)" className="rounded-md border border-borderSoft px-3 py-2" />
          <input name="car" placeholder="Modelo del vehículo" className="rounded-md border border-borderSoft px-3 py-2" />
          <input name="service" placeholder="Servicio que necesita" className="rounded-md border border-borderSoft px-3 py-2 sm:col-span-2" />
          <textarea name="message" placeholder="Mensaje" rows={4} className="rounded-md border border-borderSoft px-3 py-2 sm:col-span-2" />
          <button className="btn-primary sm:col-span-2" type="submit">Enviar solicitud</button>
          {error ? <p className="text-sm font-medium text-accent sm:col-span-2">{error}</p> : null}
          {sent ? <p className="text-sm font-medium text-green-700 sm:col-span-2">Gracias. Hemos recibido tu solicitud. Te contactaremos lo antes posible.</p> : null}
        </form>
      </section>

      <section id="contacto" className="bg-muted py-14">
        <div className="section-container grid gap-6 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-heading">Dónde estamos</h2>
            <ul className="mt-4 space-y-2 text-subtext">
              <li><strong className="text-heading">Dirección:</strong> C. de las Escombreras, 4, 28860 Paracuellos de Jarama, Madrid</li>
              <li><strong className="text-heading">Teléfono:</strong> {PHONE_DISPLAY}</li>
              <li><strong className="text-heading">WhatsApp:</strong> {PHONE_DISPLAY}</li>
              <li><strong className="text-heading">Especialidad:</strong> Taller de chapa y pintura</li>
              <li><strong className="text-heading">Horario:</strong> consultar disponibilidad por teléfono</li>
            </ul>
            <div className="mt-5 flex flex-wrap gap-3">
              <a className="btn-primary" href={`tel:${PHONE_TEL}`}>Llamar</a>
              <a className="btn-secondary" href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp</a>
              <a className="btn-secondary" href={MAP_URL} target="_blank" rel="noreferrer">Cómo llegar</a>
            </div>
          </div>
          <div className="card min-h-72 bg-white">
            <iframe
              className="h-72 w-full rounded-lg border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={MAP_EMBED_URL}
              title="Ubicación Carrocerías Aguilauto S.L."
            />
          </div>
        </div>
      </section>

      <section className="section-container py-14">
        <h2 className="text-2xl font-bold text-heading">Preguntas frecuentes</h2>
        <div className="mt-6 space-y-3">
          {faqs.map((item) => (
            <details key={item.q} className="card">
              <summary className="cursor-pointer font-semibold text-heading">{item.q}</summary>
              <p className="mt-2 text-sm text-subtext">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="bg-accent py-14 text-white">
        <div className="section-container">
          <h2 className="text-2xl font-bold">¿Necesitas reparar la carrocería de tu coche?</h2>
          <p className="mt-3 max-w-2xl text-sm text-red-50 sm:text-base">
            Contacta con Carrocerías Aguilauto S.L. y pide presupuesto de forma rápida. Te atenderemos con claridad, cercanía y presupuesto previo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#formulario" className="rounded-md bg-white px-5 py-3 text-sm font-semibold text-accent">Pedir cita</a>
            <a href={`tel:${PHONE_TEL}`} className="rounded-md border border-white px-5 py-3 text-sm font-semibold text-white">Llamar ahora</a>
            <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="rounded-md border border-white px-5 py-3 text-sm font-semibold text-white">WhatsApp</a>
          </div>
        </div>
      </section>

      <footer className="border-t border-borderSoft bg-white py-8">
        <div className="section-container grid gap-4 text-sm text-subtext md:grid-cols-3">
          <div>
            <p className="font-bold text-heading">Carrocerías Aguilauto S.L.</p>
            <p className="mt-2">Taller de chapa y pintura en Paracuellos de Jarama.</p>
            <p className="mt-2">Diseño web para negocios locales por WebPC.</p>
          </div>
          <div>
            <p className="font-semibold text-heading">Enlaces</p>
            <ul className="mt-2 space-y-1">
              <li><a href="#servicios" className="hover:text-heading">Servicios</a></li>
              <li><a href="#opiniones" className="hover:text-heading">Opiniones</a></li>
              <li><a href="#contacto" className="hover:text-heading">Contacto</a></li>
            </ul>
          </div>
          <div>
            <p><strong className="text-heading">Teléfono:</strong> {PHONE_DISPLAY}</p>
            <p className="mt-2"><strong className="text-heading">Dirección:</strong> C. de las Escombreras, 4, Paracuellos de Jarama</p>
            <p className="mt-3 text-xs">© 2026 Carrocerías Aguilauto S.L. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      <div className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-3 gap-px border-t border-borderSoft bg-white md:hidden">
        <a href={`tel:${PHONE_TEL}`} className="py-3 text-center text-sm font-semibold text-heading">Llamar</a>
        <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="py-3 text-center text-sm font-semibold text-heading">WhatsApp</a>
        <a href={MAP_URL} target="_blank" rel="noreferrer" className="py-3 text-center text-sm font-semibold text-heading">Cómo llegar</a>
      </div>
    </main>
  );
}
