import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { PROJECTS_DATA } from '../data/protfoliyoData';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS_DATA.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen bg-[#1F1F1F] text-white flex flex-col items-center justify-center p-6">
        <h2 className="text-3xl font-light mb-4">Project Not Found</h2>
        <Link
          to="/"
          className="px-6 py-3 rounded-full bg-[#28E98C] text-black font-medium"
        >
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1F1F1F] text-white py-12 px-6 md:px-16">
      <div className="max-w-4xl mx-auto">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#999999] hover:text-white border border-[#333333] px-5 py-2.5 rounded-full mb-10 transition"
        >
          <ArrowLeft size={15} />
          <span>BACK TO PORTFOLIO</span>
        </Link>

        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-4 py-1 rounded-full text-xs font-medium bg-white text-black"
            >
              {tag}
            </span>
          ))}
        </div>

        <h1 className="text-3xl md:text-5xl font-light mb-6">
          {project.title}
        </h1>

        <div className="grid grid-cols-3 gap-6 border-y border-[#333333] py-6 mb-10 text-sm">
          <div>
            <p className="text-[#999999] uppercase text-xs mb-1">Client</p>
            <p>{project.client}</p>
          </div>
          <div>
            <p className="text-[#999999] uppercase text-xs mb-1">Category</p>
            <p>{project.category}</p>
          </div>
          <div>
            <p className="text-[#999999] uppercase text-xs mb-1">Year</p>
            <p>{project.year}</p>
          </div>
        </div>

        <div className="rounded-[30px] overflow-hidden mb-10 border border-[#333333]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-[340px] md:h-[460px] object-cover"
          />
        </div>

        <h2 className="text-2xl font-light mb-4">Project Overview</h2>
        <p className="text-[#999999] leading-relaxed mb-8">
          {project.description}
        </p>

        <h3 className="text-xl font-light mb-4">Key Features</h3>
        <ul className="space-y-3">
          {project.features.map((feat, idx) => (
            <li key={idx} className="flex items-center gap-3 text-white">
              <CheckCircle2 size={18} className="text-[#28E98C]" />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};