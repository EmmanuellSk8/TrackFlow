import { createContext, useContext, useState, type ReactNode } from "react";
import type { ProjectContextType, ProjectProps } from "../types/ProjectProps";
import type { TaskProps } from "../types/TaskProps";

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const ProjectProvider = ({ children }: { children: ReactNode }) => {
  const [projects, setProjects] = useState<ProjectProps[]>([]);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  const addProject = (title: string, description: string) => {
    const newProject: ProjectProps = {
      id: crypto.randomUUID(),
      title,
      description,
      createdAt: new Date(),
      tasks: [],
      quantityCompletedTask: 0,
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const selectProject = (id: string | null) => {
    setCurrentProjectId(id);
  };

  const addTaskToProject = (projectId: string, task: TaskProps) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? { ...p, tasks: [...(p.tasks || []), task] }
          : p
      )
    );
  };

  const currentProject =
    projects.find((p) => p.id === currentProjectId) || null;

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
