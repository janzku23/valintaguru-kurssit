import Link from "next/link";
import Image from "next/image";
import logo from "../../assets/logo.png";
// import frontLogo from "../../assets/frontlogo.png"; // Palauta alkuperäisen kortin kanssa.
import FreeCourseScrollButton from "@/components/FreeCourseScrollButton";
import { freeCourseWebinar } from "@/data/freeCourseMaterials";
import Etusivulogo from "../../assets/Etusivulogo.png";
import HeroPrimaryAction from "./HeroPrimaryAction";
import HomeHeroPanel from "./HomeHeroPanel";

export default function HomeHero() {
  return (
    <>
<section className="relative h-[260px] w-full overflow-hidden border-b border-slate-200 bg-[#fffdf8] sm:h-[360px] lg:h-[460px]">
  <Image
    src={Etusivulogo}
    alt="ValintaGuru"
    fill
    priority
    sizes="100vw"
    className="object-cover object-center"
  />
</section>

{/* HERO SECTION */}
<section className="relative overflow-hidden border-b border-slate-200 bg-[#fffdf8]">
  <div className="absolute -right-28 -top-28 h-56 w-56 rounded-full bg-[#3f51e7] opacity-90 sm:h-72 sm:w-72" />

  <div className="absolute -bottom-20 -left-12 h-32 w-32 rounded-[2.5rem] border-[8px] border-[#f3a31b] opacity-80 sm:left-8 sm:h-40 sm:w-40 sm:border-[10px]" />

  <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-5 sm:py-16 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-24">

    {/* VASEN PUOLI */}
    <div>
     

    <h1 className="mt-5 max-w-3xl break-words font-serif text-[2rem] font-semibold leading-[1.02] tracking-tight sm:mt-2 sm:text-4xl md:text-6xl">
  Valmennuskurssit valintakoe G:hen ja oikeustieteen eriytyvään osioon
</h1>

 <div className="mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-2 text-xs font-bold leading-5 text-[#3f51e7] sm:px-4 sm:text-sm">
        Verkossa · Omaan tahtiin · Tavoitteellisesti
      </div>

      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-700 sm:mt-7 sm:text-lg sm:leading-8 md:text-xl">
        ValintaGurun valmennuskurssit auttavat hallitsemaan valintakokeen rakennetta, päättelyä, 
        tekstianalyysiä ja ajankäyttöä.
      </p>

      <p className="mt-6 max-w-2xl text-base leading-7 text-slate-700 sm:mt-7 sm:text-lg sm:leading-8 md:text-xl">
        Kurssimme auttavat sinua valmistautumaan valintakoe G:hen ja oikeustieteen erityvään osioon asiantuntevien opettajien avulla.
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap">
        <HeroPrimaryAction />

        <a
          href="#kurssit"
          className="inline-flex w-full items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3.5 text-center font-bold text-slate-900 transition hover:border-[#3f51e7] hover:text-[#3f51e7] sm:w-auto sm:px-7"
        >
          Tutustu kursseihin
        </a>
      </div>

      <div className="mt-7 grid max-w-xl grid-cols-1 gap-3 text-center text-sm min-[390px]:grid-cols-3 sm:mt-9">
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          <strong className="block text-lg text-[#3f51e7] sm:text-xl">
            100 %
          </strong>

          <span className="text-xs text-slate-600 sm:text-sm">
            verkossa
          </span>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          <strong className="block text-lg text-[#3f51e7] sm:text-xl">
            24/7
          </strong>

          <span className="text-xs text-slate-600 sm:text-sm">
            käytettävissä
          </span>
        </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
          <strong className="block text-lg text-[#3f51e7] sm:text-xl">
            Vuoden 2027
          </strong>

          <span className="text-xs text-slate-600 sm:text-sm">
            valmennuskurssit
          </span>
        </div>

      
      </div>
    </div>

    <HomeHeroPanel>
    <aside aria-labelledby="webinar-title" className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[2rem] border border-indigo-200 bg-white shadow-2xl shadow-indigo-950/10">
      <div className="bg-gradient-to-br from-[#173aa5] via-[#3159d9] to-[#3f51e7] p-6 text-white sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2.5 font-serif text-lg font-bold">
            <Image src={logo} alt="" width={36} height={36} className="h-9 w-9 rounded-full bg-white p-0.5" />
            ValintaGuru
          </span>
          <span className="rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em]">Maksuton tallenne</span>
        </div>
        <p className="mt-7 text-xs font-bold uppercase tracking-[0.16em] text-indigo-100">
          Webinaari <time dateTime={freeCourseWebinar.dateTime}>{freeCourseWebinar.date}</time>
        </p>
        <h2 id="webinar-title" className="mt-3 font-serif text-3xl font-semibold leading-tight sm:text-4xl">
          Yhdessä kohti valintakoetta
        </h2>
        <p className="mt-4 text-base leading-7 text-indigo-50">
          Katso webinaaritallenne omaan tahtiisi ilmaiskurssilla.
        </p>
      </div>
      <div className="p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-950">Näin pääset katsomaan</h3>
        <ol className="mt-5 space-y-4 text-sm leading-6 text-slate-600">
          <li className="flex items-start gap-3">
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-[#3f51e7]">1</span>
            <span><strong className="font-bold text-slate-900">Ilmoittaudu ilmaiskurssille</strong> alla olevalla lomakkeella.</span>
          </li>
          <li className="flex items-start gap-3">
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-[#3f51e7]">2</span>
            <span><strong className="font-bold text-slate-900">Luo tunnus sähköpostikutsun kautta</strong> ja kirjaudu kurssialustalle.</span>
          </li>
          <li className="flex items-start gap-3">
            <span aria-hidden="true" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 font-bold text-[#3f51e7]">3</span>
            <span><strong className="font-bold text-slate-900">Avaa ilmaiskurssin etusivu.</strong> Tallenne löytyy kohdasta Webinaaritallenne.</span>
          </li>
        </ol>
        <FreeCourseScrollButton className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#3f51e7] px-5 py-3 text-center text-sm font-bold text-white transition hover:bg-[#3142d6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f51e7]">
          Ilmoittaudu ilmaiskurssille <span aria-hidden="true">→</span>
        </FreeCourseScrollButton>
        <Link href="/kirjaudu?next=%2Fkurssi%2Filmais-kurssi%23webinaari" className="mt-3 flex min-h-11 items-center justify-center text-center text-sm font-bold text-[#3142d6] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3f51e7]">
          Onko sinulla jo tunnus? Kirjaudu katsomaan →
        </Link>
      </div>
    </aside>
    </HomeHeroPanel>

{/* ALKUPERÄINEN KURSSIALUSTAKORTTI — palauta kampanjan jälkeen.
<div className="relative mx-auto w-full max-w-xl px-1 sm:px-0">
  <div className="absolute -inset-2 rounded-[1.75rem] bg-[#f3a31b] sm:-inset-4 sm:rounded-[2.25rem]" />

  <div className="relative overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/15 sm:rounded-[2rem] sm:p-3">
    <Image
      src={frontLogo}
      alt="ValintaGurun kurssialusta"
      sizes="(max-width: 1024px) 100vw, 560px"
      className="aspect-[16/10] w-full rounded-[1.1rem] object-cover sm:aspect-[4/2] sm:rounded-[1.4rem]"
    />

    <div className="absolute bottom-4 left-4 right-4 rounded-xl bg-white/95 p-3 shadow-lg backdrop-blur sm:bottom-7 sm:left-7 sm:right-7 sm:rounded-2xl sm:p-4">
      <p className="text-sm font-bold text-[#3f51e7]">
        Uudistunut kurssialusta
      </p>

      <p className="mt-1 text-sm font-semibold leading-5 sm:text-base sm:leading-normal">
        Teoria, harjoitukset ja oma edistyminen yhdessä paikassa.
      </p>
    </div>
  </div>
</div>
*/}
  </div>
</section>
    </>
  );
}
