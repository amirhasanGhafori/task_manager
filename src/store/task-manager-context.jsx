import { createContext, useState } from 'react';

export const ProjectContext = createContext({
    projectsState: { selectedProjectId: undefined, projects: [], tasks: [] },
    setProjectsState:()=>{},
    handelAddProject: () => { },
    handelDeleteProject: () => { },
    handelAddTask: () => { },
    handelDeleteTask: () => { },
    handelCancelAddProject: () => { },
    handelStartAtProject: () => { },
    handelSelectProject: () => { }
});

export const ProjectContextProvider = ({ children }) => {


    const [projectsState, setProjectsState] = useState({
        selectedProjectId: undefined,
        projects: [],
        tasks: []
    });



    function handelAddTask(data) {
        setProjectsState(prev => {
            const taskId = Math.random();
            console.log(data)
            const newTask = {
                text: data,
                projectId: prev.selectedProjectId,
                id: taskId
            }
            return {
                ...prev,
                tasks: [newTask, ...prev.tasks,]
            }
        });
    }

    function handelDeleteTask(id) {
        setProjectsState(prevState => {
            return {
                ...prevState,
                tasks: prevState.tasks.filter(task => task.id !== id)
            }
        })
    }


    function handelSelectProject(id) {
        setProjectsState(prevState => {
            return {
                ...prevState,
                selectedProjectId: id
            }
        })
    }

    function handelDeleteProject() {
        setProjectsState(prevState => {
            return {
                ...prevState,
                selectedProjectId: undefined,
                projects: prevState.projects.filter(project => project.id !== prevState.selectedProjectId)
            }
        })
    }

    function handelStartAtProject() {
        setProjectsState(prevState => {
            return {
                ...prevState,
                selectedProjectId: null
            }
        })

        console.log(projectsState)
    }


    function handelCancelAddProject() {
        setProjectsState(prevState => {
            return {
                ...prevState,
                selectedProjectId: undefined
            }
        })
    }

    function handelAddProject(projectData) {
        const projectId = Math.random();
        setProjectsState(prev => {
            const newProject = {
                ...projectData,
                id: projectId
            }
            return {
                ...prev,
                selectedProjectId: undefined,
                projects: [...prev.projects, newProject]
            }
        });
    }



    const ctxValue = {
        projectsState: projectsState,
        setProjectsState:setProjectsState,
        setProjectsState: setProjectsState,
        handelAddProject: handelAddProject,
        handelDeleteProject: handelDeleteProject,
        handelAddTask: handelAddTask,
        handelDeleteTask: handelDeleteTask,
        handelCancelAddProject: handelCancelAddProject,
        handelStartAtProject: handelStartAtProject,
        handelSelectProject: handelSelectProject
    };

    return (
        <ProjectContext.Provider value={ctxValue}>
            {children}
        </ProjectContext.Provider>
    );
};
