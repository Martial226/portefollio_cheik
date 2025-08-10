import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Contact() {
  return (
    <>
      <Head>
        <title>Contact | Portfolio de Martial</title>
      </Head>
      <Navbar />
      <main className="p-6 max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-center">Contactez-moi</h1>
        <p className="text-lg text-center mb-6">
          Vous pouvez me contacter par email à : <a className="text-blue-500" href="mailto:shorgomartial@gmail.com">shorgomartial@gmail.com</a>
        </p>
        <form className="flex flex-col gap-4">
          <input type="text" placeholder="Votre nom" className="p-2 border rounded" />
          <input type="email" placeholder="Votre email" className="p-2 border rounded" />
          <textarea placeholder="Votre message" className="p-2 border rounded h-32" />
          <button type="submit" className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Envoyer</button>
        </form>
      </main>
      <Footer />
    </>
  )
}
