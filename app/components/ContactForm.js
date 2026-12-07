"use client";

import { useState } from "react";

const URL_FORMSPREE = "https://formspree.io/f/maejnewo";

const estiloCampo =
  "mt-2 w-full rounded-lg border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 focus:border-amber-400 focus:outline-none";

export default function ContactForm() {
  // "inicial", "enviando", "enviado" o "error"
  const [estado, setEstado] = useState("inicial");

  async function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    setEstado("enviando");

    try {
      const respuesta = await fetch(URL_FORMSPREE, {
        method: "POST",
        body: new FormData(formulario),
        headers: { Accept: "application/json" },
      });
      setEstado(respuesta.ok ? "enviado" : "error");
    } catch {
      setEstado("error");
    }
  }

  if (estado === "enviado") {
    return (
      <p
        role="status"
        className="mt-10 rounded-2xl border border-amber-400/40 bg-amber-400/10 p-8 text-center text-xl"
      >
        Gracias, te contesto pronto.
      </p>
    );
  }

  return (
    <form
      action={URL_FORMSPREE}
      method="POST"
      onSubmit={enviar}
      className="mt-10 space-y-5"
    >
      <label className="block">
        Nombre
        <input name="nombre" type="text" required autoComplete="name" className={estiloCampo} />
      </label>
      <label className="block">
        Email
        <input name="email" type="email" required autoComplete="email" className={estiloCampo} />
      </label>
      <label className="block">
        Mensaje
        <textarea name="mensaje" rows={5} required className={estiloCampo} />
      </label>

      {estado === "error" && (
        <p role="alert" className="text-red-400">
          No se ha podido enviar. Inténtalo de nuevo en unos minutos.
        </p>
      )}

      <button
        type="submit"
        disabled={estado === "enviando"}
        className="w-full rounded-full bg-amber-400 px-8 py-3 font-semibold text-slate-950 transition-colors hover:bg-amber-300 disabled:opacity-60"
      >
        {estado === "enviando" ? "Enviando..." : "Enviar"}
      </button>
    </form>
  );
}
