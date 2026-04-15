'use client'
import { useMemo, useState } from 'react'

type Lang = 'es' | 'en' | 'it'

type Copy = {
  badge: string
  title: string
  subtitle: string
  cta: string
  language: string
  name: string
  email: string
  birth: string
  concern: string
  concernPlaceholder: string
  previewTitle: string
  yourSign: string
  yourCards: string
  recommendations: string
  howWorks: string
  step1: string
  step2: string
  step3: string
  step4: string
  premium: string
  footer: string
  signLabel: string
}

const copy: Record<Lang, Copy> = {
  es: {
    badge: 'Lectura espiritual con IA',
    title: 'Tarot, horóscopo y claridad para tus decisiones',
    subtitle:
      'Ingresa tus datos, elige tu idioma y recibe una lectura clara, bonita y fácil de entender.',
    cta: 'Quiero mi lectura',
    language: 'Idioma',
    name: 'Nombre',
    email: 'Correo electrónico',
    birth: 'Fecha de nacimiento',
    concern: '¿Qué te preocupa?',
    concernPlaceholder: 'Ejemplo: amor, trabajo, dinero, dudas personales...',
    previewTitle: 'Vista previa de tu lectura',
    yourSign: 'Tu signo',
    yourCards: 'Tus cartas',
    recommendations: 'Recomendaciones para hoy',
    howWorks: 'Cómo funciona',
    step1: '1. Te registras',
    step2: '2. Realizas tu pago',
    step3: '3. La IA genera tu lectura',
    step4: '4. La recibes y la guardas',
    premium: 'Lectura personalizada en español, inglés e italiano',
    footer: 'Lectura orientativa para crecimiento personal y reflexión.',
    signLabel: 'Signo zodiacal'
  },
  en: {
    badge: 'Spiritual reading with AI',
    title: 'Tarot, horoscope and clarity for your decisions',
    subtitle:
      'Enter your details, choose your language, and receive a clear, beautiful and easy-to-understand reading.',
    cta: 'Get my reading',
    language: 'Language',
    name: 'Name',
    email: 'Email',
    birth: 'Birth date',
    concern: 'What worries you?',
    concernPlaceholder: 'Example: love, work, money, personal doubts...',
    previewTitle: 'Preview of your reading',
    yourSign: 'Your sign',
    yourCards: 'Your cards',
    recommendations: 'Recommendations for today',
    howWorks: 'How it works',
    step1: '1. You register',
    step2: '2. You complete payment',
    step3: '3. AI generates your reading',
    step4: '4. You receive and save it',
    premium: 'Personalized reading in Spanish, English and Italian',
    footer: 'Guidance for personal reflection and growth.',
    signLabel: 'Zodiac sign'
  },
  it: {
    badge: 'Lettura spirituale con IA',
    title: 'Tarocchi, oroscopo e chiarezza per le tue decisioni',
    subtitle:
      'Inserisci i tuoi dati, scegli la lingua e ricevi una lettura chiara, elegante e facile da capire.',
    cta: 'Voglio la mia lettura',
    language: 'Lingua',
}