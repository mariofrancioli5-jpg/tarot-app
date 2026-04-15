'use client'
import { useState } from 'react'

const texts = {
  es: {
    title: 'Tarot y Horóscopo IA',
    name: 'Nombre',
    email: 'Correo',
    birth: 'Fecha de nacimiento',
    concern: '¿Qué te preocupa?',
    button: 'Quiero mi respuesta'
  },
  en: {
    title: 'AI Tarot & Horoscope',
    name: 'Name',
    email: 'Email',
    birth: 'Birth date',
    concern: 'What worries you?',
    button: 'Get my answer'
  },
  it: {
    title: 'Tarocchi e Oroscopo IA',
    name: 'Nome',
    email: 'Email',
    birth: 'Data di nascita',
    concern: 'Cosa ti preoccupa?',
    button: 'Voglio la mia risposta'
  }
} as const

type Lang = 'es' | 'en' | 'it'

export default function Page() {
  const [lang, setLang] = useState<Lang>('es')
  const t = texts[lang]

  return (
    <div style={{ padding: 20 }}>
      <select
        value={lang}
        onChange={(e) => setLang(e.target.value as Lang)}
      >
        <option value="es">Español</option>
        <option value="en">English</option>
        <option value="it">Italiano</option>
      </select>

      <h1>{t.title}</h1>

      <input placeholder={t.name} />
      <br />
      <br />

      <input placeholder={t.email} />
      <br />
      <br />

      <input type="date" />
      <br />
      <br />

      <textarea placeholder={t.concern}></textarea>
      <br />
      <br />

      <button>{t.button}</button>
    </div>
  )
}