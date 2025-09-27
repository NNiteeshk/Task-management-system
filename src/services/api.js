// import config from '../config/config';

// Project Service
// export const projectService = {
//   // Create a new project
//   createProject: async (projectData) => {
//     try {
//       const response = await fetch(`${config.api.baseURL}/projects`, {
//         method: 'POST',
//         headers: config.api.headers,
//         body: JSON.stringify(projectData),
//       });
//       
//       if (!response.ok) {
//         throw new Error('Failed to create project');
//       }
//       
//       return await response.json();
//     } catch (error) {
//       console.error('Error creating project:', error);
//       throw error;
//     }
//   },
//   // Get all projects
//   getProjects: async () => {
//     try {
//       const response = await fetch(`${config.api.baseURL}/projects`, {
//         headers: config.api.headers
//       });
//       if (!response.ok) {
//         throw new Error('Failed to fetch projects');
//       }
//       return await response.json();
//     } catch (error) {
//       console.error('Error fetching projects:', error);
//       throw error;
//     }
//   },
//   // Get a single project by ID
//   getProject: async (projectId) => {
//     try {
//       const response = await fetch(`${config.api.baseURL}/projects/${projectId}`, {
//         headers: config.api.headers
//       });
//       if (!response.ok) {
//         throw new Error('Failed to fetch project');
//       }
//       return await response.json();
//     } catch (error) {
//       console.error('Error fetching project:', error);
//       throw error;
//     }
//   },
//   // Update a project
//   updateProject: async (projectId, projectData) => {
//     try {
//       const response = await fetch(`${config.api.baseURL}/projects/${projectId}`, {
//         method: 'PUT',
//         headers: config.api.headers,
//         body: JSON.stringify(projectData),
//       });
//       
//       if (!response.ok) {
//         throw new Error('Failed to update project');
//       }
//       
//       return await response.json();
//     } catch (error) {
//       console.error('Error updating project:', error);
//       throw error;
//     }
//   },
//   // Delete a project
//   deleteProject: async (projectId) => {
//     try {
//       const response = await fetch(`${config.api.baseURL}/projects/${projectId}`, {
//         method: 'DELETE',
//         headers: config.api.headers
//       });
//       
//       if (!response.ok) {
//         throw new Error('Failed to delete project');
//       }
//       
//       return await response.json();
//     } catch (error) {
//       console.error('Error deleting project:', error);
//       throw error;
//     }
//   }
// }; 