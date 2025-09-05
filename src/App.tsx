import { ProjectList } from "./components/ContainerProjects";
import { TaskBoard } from "./components/OnBoardTask";
import { ProjectProvider, UseProject } from "./context/ProjectProvider";

const Main = () => {
  const { currentProject } = UseProject();

  return (
    <div>
      {!currentProject && (
        <>
          <ProjectList />
        </>
      )}
      {currentProject && <TaskBoard />}
    </div>
  );
};

function App() {
  return (
    <ProjectProvider>
      <Main />
    </ProjectProvider>
  );
}

export default App