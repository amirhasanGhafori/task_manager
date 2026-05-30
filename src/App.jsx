
import './App.css'
import ProjectSidebar from './components/ProjectSidebar'
import NewProject from './components/NewProject'
import NoProjectSelected from './components/NoProjectSelected'
import { useContext } from 'react'
import SelectedProject from './components/SelectedProject'
import {ProjectContext, ProjectContextProvider} from '../src/store/task-manager-context'

function App() {


  const {projectsState} = useContext(ProjectContext);

  const selectedProject = projectsState.projects.find(project => project.id === projectsState.selectedProjectId)

  let content = <SelectedProject project={selectedProject}></SelectedProject>;

  if (projectsState.selectedProjectId === null) {
    content = <NewProject />
  } else if (projectsState.selectedProjectId === undefined) {
    content = <NoProjectSelected />
  } else {

  }


  return (
      <main className='h-screen my-8 flex gap-8'>
        <ProjectSidebar />
        {content}
      </main>
  )
}

export default App
