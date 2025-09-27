import React from 'react';
import './ViewProjects.css';

function ViewProjects({ projects }) {
  return (
    <div className="view-projects-container">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map(project => (
          <div key={project.id} className="project-card">
            <h3>{project.title}</h3>
            <div className="project-details">
              <p><strong>Description:</strong> {project.description}</p>
              <p><strong>Due Date:</strong> {project.dueDate}</p>
              <p><strong>Priority:</strong> {project.priority}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ViewProjects; 