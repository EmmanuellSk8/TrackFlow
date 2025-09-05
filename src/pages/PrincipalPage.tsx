import { useState } from "react"
import { OnboardingTask } from "../components/OnBoardTask"
import { TaskProvider } from "../context/TaskContext"
import { ProjectProvider } from "../context/ProjectProvider";
import { ContainerProjects } from "../components/ContainerProjects";

function PrincipalPage() {
const [currentView, setCurrentView] = useState<"projects" | "tasks">("projects") ;
    return (

        <div className="mt-10">
            <TaskProvider>
                {currentView === "tasks" && (
                    <OnboardingTask
                    onProjects={() => setCurrentView("projects")}
                    currentView={currentView}
                    />
                )}
            </TaskProvider>
            <ProjectProvider>
                <ContainerProjects
                
                />
            </ProjectProvider>
            <div className="mt-20"></div>
                <OnboardingTask
                onProjects={() => setCurrentView("projects")}
                currentView={currentView}
                />
        </div>
    )
}

export default PrincipalPage