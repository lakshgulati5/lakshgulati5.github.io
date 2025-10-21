import React from 'react';
import ProjectRow from './ProjectRow';

const projectData = [
  { id: 1, name: 'Project Name 1', users: 'list, of, authorized, users', isMember: false, hwSets: [{ id: 1, name: 'HWSet1', checkedOut: 50, total: 100 }, { id: 2, name: 'HWSet2', checkedOut: 0, total: 100 }] },
  { id: 2, name: 'Project Name 2', users: 'list, of, authorized, users', isMember: true, hwSets: [{ id: 1, name: 'HWSet1', checkedOut: 50, total: 100 }, { id: 2, name: 'HWSet2', checkedOut: 0, total: 100 }] },
  { id: 3, name: 'Project Name 3', users: 'list, of, authorized, users', isMember: false, hwSets: [{ id: 1, name: 'HWSet1', checkedOut: 0, total: 100 }, { id: 2, name: 'HWSet2', checkedOut: 0, total: 100 }] },
];

function Projects() {
  return (
    <div>
      <h1>Projects</h1>
      {projectData.map(project => (
        <ProjectRow key={project.id} project={project} />
      ))}
    </div>
  );
}

export default Projects;