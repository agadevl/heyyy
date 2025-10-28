import { notFound } from "next/navigation";

interface Project {
  title: string;
  description: string;
  // Add other project properties as needed
}

async function getProject(slug: string): Promise<Project | null> {
  // Implement your project fetching logic here
  return null;
}

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const project = await getProject(params.slug);

  if (!project) return notFound();

  return (
    <main className="min-h-screen px-6 py-20 bg-gradient-to-br from-slate-900 to-slate-800 text-white">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-4 text-indigo-400">{project.title}</h1>
        <p className="text-gray-300 mb-8">{project.description}</p>
      </div>
    </main>
  );
}