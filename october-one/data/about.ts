import type { Text } from "./site";

// Our Story content, supplied by Paolo. Edit the text here; both pages update.

// PRIVACY: set to true only after BOTH Anna and Paolo approve publishing it.
export const approvals = {
  birthDates: false, // the 1 October birthdays and birth years behind the name
  relationship: false, // the romantic relationship
};

export type Paragraph = Text & { needs?: keyof typeof approvals };

export const published = (list: Paragraph[]) => list.filter((p) => !p.needs || approvals[p.needs]);

export const lead: Text = {
  en: "Two personalities and two different paths, finding a shared language through music.",
  it: "Due personalità e due percorsi diversi che nella musica trovano un linguaggio comune.",
};

export const story: Paragraph[] = [
  {
    needs: "birthDates",
    en: "The name October One has a very personal meaning. Both were born on 1 October: Anna in 2007 and Paolo in 1998. That coincidence gave the project its name.",
    it: "Il nome October One ha un significato molto personale. Entrambi sono nati il 1° ottobre: Anna nel 2007 e Paolo nel 1998. Da questa coincidenza è nato il nome del progetto.",
  },
  {
    en: "October One was born in March 2026, when Anna, a vocalist, met Paolo, a guitarist and music producer. A teacher they had in common suggested that Anna collaborate with him.",
    it: "October One nasce nel marzo 2026 dall'incontro tra Anna, cantante, e Paolo, chitarrista e produttore musicale. È stato un insegnante in comune a suggerire ad Anna di collaborare con lui.",
  },
  {
    en: "Paolo was looking for a female vocalist to join him for live performances at local venues and events. After their first rehearsal, the musical connection was immediate.",
    it: "Paolo cercava una voce femminile con cui esibirsi dal vivo in locali ed eventi della zona. Fin dalla prima prova, l'intesa musicale è stata immediata.",
  },
  {
    en: "At first they focused on playing live. Over time Paolo introduced Anna to his production work and shared some of his earlier productions, and the wish to create something of their own took shape: her voice and his creativity, together.",
    it: "All'inizio si sono dedicati soprattutto ai live. Col tempo Paolo ha fatto conoscere ad Anna il suo lavoro di produzione e alcuni brani realizzati in passato: da lì è nata la voglia di creare qualcosa di loro, unendo la voce di lei e la creatività di lui.",
  },
  {
    en: "No More Shadows, their first single, became the first major outcome of that collaboration.",
    it: "No More Shadows, il loro primo singolo, è il primo grande frutto di questa collaborazione.",
  },
  {
    needs: "relationship",
    en: "Their relationship also grew beyond music and became romantic. Shared experiences, emotions and points of view are now part of October One.",
    it: "Il loro legame è andato oltre la musica, diventando anche una relazione sentimentale. Esperienze, emozioni e sensibilità condivise oggi fanno parte di October One.",
  },
];

export const closing: Text = {
  en: "Two souls, one direction: turning who we are and what we feel into music.",
  it: "Due anime, una sola direzione: trasformare in musica ciò che siamo e ciò che sentiamo.",
};

type Step = { title: Text; text: Text; ahead?: boolean };

export const journey: Step[] = [
  { title: { en: "On stage", it: "Sul palco" }, text: { en: "It began with performing together live.", it: "Tutto comincia suonando insieme dal vivo." } },
  { title: { en: "Chemistry", it: "Intesa" }, text: { en: "Playing side by side, they discovered their musical chemistry.", it: "Fianco a fianco scoprono la loro intesa artistica." } },
  { title: { en: "Songwriting", it: "Scrittura" }, text: { en: "They moved on to writing original songs.", it: "Passano alla scrittura di brani originali." } },
  { title: { en: "Production", it: "Produzione" }, text: { en: "Together they began exploring music production and new sounds.", it: "Iniziano a esplorare insieme la produzione musicale e nuove sonorità." } },
  { title: { en: "Identity", it: "Identità" }, text: { en: "Little by little, a musical identity of their own took shape.", it: "Poco a poco prende forma un'identità musicale tutta loro." } },
  { title: { en: "No More Shadows", it: "No More Shadows" }, text: { en: "Their first single, and the start of a new chapter.", it: "Il primo singolo e l'inizio di un nuovo capitolo." } },
  { ahead: true, title: { en: "What comes next", it: "Cosa verrà" }, text: { en: "More live performances, more original releases and, in time, a full album.", it: "Altri live, nuove uscite originali e, col tempo, un album intero." } },
];

export const process = {
  intro: {
    en: "Every song begins with a shared idea: a feeling, a thought, a melody, or simply something they want to say. They explore it together, developing the lyrics and looking for the melody that captures it best.",
    it: "Ogni brano nasce da un'idea condivisa: una sensazione, un pensiero, una melodia o semplicemente qualcosa da esprimere. La esplorano insieme, sviluppando il testo e cercando la melodia che la racconta meglio.",
  },
  tools: {
    en: "Sometimes a guitar or a piano is enough to find the direction. Other times the idea grows directly on the computer.",
    it: "A volte bastano una chitarra o un pianoforte per trovare la strada. Altre volte l'idea cresce direttamente al computer.",
  },
  roles: [
    {
      who: { en: "Anna", it: "Anna" },
      does: {
        en: ["Brings lyrics and melodies to life", "Gives the songs vocal expression", "Interprets the emotion in each one"],
        it: ["Dà vita a testi e melodie", "Dà ai brani la sua espressione vocale", "Interpreta l'emozione di ogni canzone"],
      },
    },
    {
      who: { en: "Paolo", it: "Paolo" },
      does: {
        en: ["Builds the instrumental foundations", "Shapes the overall sound", "Develops the production", "Creates the musical atmosphere"],
        it: ["Costruisce la base strumentale", "Modella il suono nel suo insieme", "Cura la produzione musicale", "Crea l'atmosfera del brano"],
      },
    },
  ],
  together: {
    en: "Both exchange ideas, experiment with sounds and refine every detail, in a continuous dialogue between songwriting, interpretation and production.",
    it: "Insieme si scambiano idee, sperimentano suoni e curano ogni dettaglio, in un dialogo continuo tra scrittura, interpretazione e produzione.",
  },
  philosophy: {
    en: "We believe that the most meaningful songs come from giving emotions the freedom to take shape.",
    it: "Crediamo che le canzoni più vere nascano lasciando alle emozioni la libertà di prendere forma.",
  },
};

export const sound = {
  genres: [
    { en: "Pop", it: "Pop" },
    { en: "Soul", it: "Soul" },
    { en: "Electronic", it: "Elettronica" },
  ],
  intro: {
    en: "Open to experimentation, without limiting themselves to a single genre.",
    it: "Aperti alla sperimentazione, senza limitarsi a un solo genere.",
  },
  themes: [
    { en: "Love", it: "Amore" },
    { en: "Vulnerability", it: "Vulnerabilità" },
    { en: "Rebirth", it: "Rinascita" },
    { en: "Freedom", it: "Libertà" },
    { en: "Introspection", it: "Introspezione" },
  ],
};

// Press kit biography. Stays empty until Paolo and Anna approve a press version.
export const officialBio = { en: [] as string[], it: [] as string[] };

export const profiles = [
  {
    name: "Anna",
    role: { en: "Vocalist", it: "Cantante" } as Text,
    bio: {
      en: ["Anna is the voice of October One. She brings lyrics and melodies to life and interprets the emotion behind each song."],
      it: ["Anna è la voce di October One. Dà vita a testi e melodie e interpreta l'emozione di ogni canzone."],
    },
    photo: "/photos/anna.jpg",
    width: 360,
    height: 450,
    alt: { en: "Anna in profile, singing with her hands at her chin", it: "Anna di profilo, mentre canta con le mani al mento" },
  },
  {
    name: "Paolo",
    role: { en: "Guitarist and music producer", it: "Chitarrista e produttore musicale" } as Text,
    bio: {
      en: ["Paolo plays guitar and produces. He builds the instrumentals, shapes the sound and creates the atmosphere around each idea."],
      it: ["Paolo suona la chitarra e produce. Costruisce le basi strumentali, modella il suono e crea l'atmosfera attorno a ogni idea."],
    },
    photo: "/photos/paolo.jpg",
    width: 440,
    height: 550,
    alt: { en: "A hooded musician with one hand on a MIDI keyboard", it: "Un musicista incappucciato con una mano su una tastiera MIDI" },
  },
];
