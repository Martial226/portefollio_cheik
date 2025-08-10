import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import ProjectCard from '../components/ProjectCard'

export default function Projects() {
  const projects = [
    {
      title: 'Site de vente de pagnes',
      description: 'Un site e-commerce responsive pour vendre du pagne traditionnel.',
      image: '/projects/pagne-store.png'
    },
    {
      title: 'Plateforme de services AFRISMART',
      description: 'Application mobile pour connecter artisans et clients.',
      image: '/projects/afrismart-app.png'
    }
  ]

  return (
    <>
      <Head>
        <title>Projets | Portfolio de Martial</title>
      </Head>
      <Navbar />
      <main className="p-6">
        <h1 className="text-3xl font-bold mb-6 text-center">Mes Projets</h1>
        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              image={project.image}
            />
          ))}
        </div>
      </main>
      <Footer />
    </>
  )
}
