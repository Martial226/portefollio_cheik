import Image from 'next/image'

export default function ProjectCard({ title, description, image }) {
  return (
    <div className="border rounded-lg p-4 shadow-md">
      <Image src={image} alt={title} width={400} height={200} className="rounded mb-4" />
      <h2 className="text-xl font-semibold mb-2">{title}</h2>
      <p>{description}</p>
    </div>
  )
}
