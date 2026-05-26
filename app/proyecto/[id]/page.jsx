import { notFound } from 'next/navigation';
import portfolioData from '@/data/portfolio.json';
import ProjectDetailView from '@/components/ProjectDetailView';

export async function generateStaticParams() {
  return portfolioData.projects.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);
  if (!project) return { title: 'Proyecto no encontrado' };
  return {
    title: `${project.title} — ANTO462`,
    description: project.description,
  };
}

export default async function Page({ params }) {
  const { id } = await params;
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) notFound();

  return (
    <ProjectDetailView
      project={project}
      allProjects={portfolioData.projects}
    />
  );
}
