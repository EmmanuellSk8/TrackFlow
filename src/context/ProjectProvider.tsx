import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { ProjectContextType, ProjectProps } from "../types/ProjectProps";
import type { TaskProps } from "../types/TaskProps";

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<ProjectProps[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  // Función para obtener un proyecto específico con sus tareas
  const fetchProjectWithTasks = async (projectId: string): Promise<ProjectProps | null> => {
    try {
      const res = await fetch(`http://localhost:4000/projects/${projectId}`);
      if (!res.ok) throw new Error("Error obteniendo proyecto");
      const project = await res.json();
      return project;
    } catch (err) {
      console.error("Error fetching project:", err);
      return null;
    }
  };

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await fetch("http://localhost:4000/projects");
        if (!res.ok) throw new Error("Error obteniendo proyectos");
        const data = await res.json();
        setProjects(data);
      } catch (err) {
        console.error("Error fetching projects:", err);
      }
    };
    fetchProjects();
  }, []);

  const addProject = (project: ProjectProps) => {
    setProjects(prev => [...prev, project]);
  };

  const selectProject = async (id: string | null) => {
    setCurrentProjectId(id);
    
    // Si se selecciona un proyecto, obtener sus datos actualizados con tareas
    if (id) {
      const updatedProject = await fetchProjectWithTasks(id);
      if (updatedProject) {
        setProjects(prev => 
          prev.map(p => p.id === id ? updatedProject : p)
        );
      }
    }
  };

  const addTaskToProject = async (projectId: string, task: TaskProps) => {
    // Actualizar el estado local inmediatamente
    setProjects(prev =>
      prev.map(project => {
        if (project.id === projectId) {
          const updatedTasks = [...(project.tasks || []), task];
          return {
            ...project,
            tasks: updatedTasks,
            quantityCompletedTask: updatedTasks.filter(t => t.state === 'completed').length
          };
        }
        return project;
      })
    );
    
    // Opcional: refrescar el proyecto completo desde el servidor
    const updatedProject = await fetchProjectWithTasks(projectId);
    if (updatedProject) {
      setProjects(prev => 
        prev.map(p => p.id === projectId ? updatedProject : p)
      );
    }
  };

  const currentProject = projects.find((p) => p.id === currentProjectId) || null;

  return (
    <ProjectContext.Provider
      value={{
        projects,
        addProject,
        selectProject,
        currentProject,
        addTaskToProject,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
};

export const UseProject = () => {
  const context = useContext(ProjectContext);
  if (!context) throw new Error("useProject debe usarse dentro de ProjectProvider");
  return context;
};