import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function About() {
  return (
    <>
      <Head>
        <title>À propos | Portfolio de Martial</title>
      </Head>
      <Navbar />
      <main className="p-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4">À propos de moi</h1>
        <p className="text-lg">
          Je suis un étudiant en développement web et data science passionné par la création de solutions utiles et fonctionnelles. 
          J’ai déjà travaillé sur plusieurs projets personnels et académiques, et j’aime apprendre en continu.
        </p>
      </main>
      <Footer />
    </>
  )
}
