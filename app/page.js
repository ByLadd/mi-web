import ContactForm from "./components/ContactForm";

// TODO: cambia el nombre y la frase principal
const nombre = "Mi Primera Inmobiliaria";
const frase =
  "Te ayudamos a comprar, vender o alquilar tu casa con un trato cercano y sin complicaciones.";

// TODO: cambia estos 3 servicios por los tuyos
const servicios = [
  {
    titulo: "Valoración gratuita", // TODO
    texto:
      "Calculamos el precio de tu vivienda según el mercado de tu zona, sin compromiso.", // TODO
  },
  {
    titulo: "Venta y alquiler", // TODO
    texto:
      "Publicamos tu inmueble, organizamos las visitas y filtramos a los interesados.", // TODO
  },
  {
    titulo: "Gestión de papeleo", // TODO
    texto:
      "Te acompañamos con contratos, hipoteca y notaría hasta la entrega de llaves.", // TODO
  },
];

export default function Home() {
  return (
    <main>
      <header className="mx-auto max-w-5xl px-6 py-24 text-center sm:py-32">
        <h1 className="text-4xl font-bold tracking-tight text-balance sm:text-6xl">
          {nombre}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-300 sm:text-xl">
          {frase}
        </p>
        <a
          href="#contacto"
          className="mt-10 inline-block rounded-full bg-amber-400 px-8 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-300"
        >
          Contactar
        </a>
      </header>

      <section className="border-y border-slate-800 bg-slate-900/50">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="text-center text-3xl font-bold">Qué ofrecemos</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {servicios.map((servicio) => (
              <article
                key={servicio.titulo}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
              >
                <h3 className="text-xl font-semibold text-amber-400">
                  {servicio.titulo}
                </h3>
                <p className="mt-3 text-slate-300">{servicio.texto}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="contacto" className="mx-auto max-w-xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold">Contacto</h2>
        <p className="mt-3 text-center text-slate-300">
          Cuéntanos qué necesitas.
        </p>
        <ContactForm />
      </section>
    </main>
  );
}
