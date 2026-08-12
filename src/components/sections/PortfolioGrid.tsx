import React from 'react';
import { Link } from 'react-router-dom';
import type { PortfolioProject } from '../../types';
import { ArrowRight } from '../common/Icons';
import './PortfolioGrid.css';

interface PortfolioGridProps {
  projects: PortfolioProject[];
  className?: string;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  projects,
  className = ''
}) => {
  // Take top 3 projects for the wireframe 3-column row
  const displayProjects = projects.slice(0, 3);

  return (
    <div className={`wireframe-portfolio-grid ${className}`}>
      {displayProjects.map((project) => (
        <article key={project.id} className="wireframe-project-card">
          {/* Top Image Screenshot Frame */}
          <div className="project-image-box">
            <img
              src={project.image}
              alt={`${project.title} screenshot`}
              className="project-screenshot-img"
              loading="lazy"
            />
            <div className="project-image-overlay" aria-hidden="true"></div>
            {project.impactMetrics && project.impactMetrics.length > 0 && (
              <span className="project-metric-pill">{project.impactMetrics[0]}</span>
            )}
          </div>

          {/* Card Body */}
          <div className="project-info-body">
            <div className="project-meta-row">
              <span className="project-category-lbl">{project.solutionType}</span>
            </div>

            <h3 className="project-client-name">{project.title}</h3>
            <p className="project-description-text">{project.description}</p>

            <div className="project-link-wrap">
              <Link to="/case-studies" className="project-action-link">
                <span>Visit Case Study</span>
                <span className="portfolio-arrow-wrap">
                  <ArrowRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
};

