import React from 'react';
import HardwareSet from './HardwareSet';
// Requirement: Use components from a library like Material UI
import Button from '@mui/material/Button';

function ProjectRow({ project }) {
  return (
    <div className={`project-row ${project.isMember ? 'member' : ''}`}>
      <div className="project-info">
        <h2>{project.name}</h2>
        <p>{project.users}</p>
      </div>
      <div className="hardware-sets">
        {project.hwSets.map(hwSet => (
          <HardwareSet key={hwSet.id} hwSet={hwSet} />
        ))}
      </div>
      <div className="join-leave">
        <Button variant="contained" color={project.isMember ? 'secondary' : 'primary'}>
          {project.isMember ? 'Leave' : 'Join'}
        </Button>
      </div>
    </div>
  );
}

export default ProjectRow;