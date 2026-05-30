import Button from "./Button";
import { ProjectContext } from '../store/task-manager-context'
import { useContext } from 'react'

export default function ProjectSidebar() {

    const {handelStartAtProject,handelSelectProject,projectsState} = useContext(ProjectContext);
    return (
        <>
            <aside className="w-1/3 px-8 py-16 bg-stone-900 text-stone-50 md:w-72 rounded-r-xl ">
                <h2 className="mb-8 font-bold uppercase md:text-xl text-stone-200">yout projects</h2>
                <div >

                    <Button className="border-b w-full text-left pb-2 border-stone-700 cursor-pointer hover:border-stone-500 transition" onClick={handelStartAtProject}>
                        + Add Project
                    </Button>
                </div>
                <ul className="flex flex-col gap-y-1 mt-8">
                    {projectsState.projects.map((project) => {

                        let cssClasses = "w-full text-left px-2 py-1 rounded-sm my-1 text-stone-400 hover:text-stone-200 hover:bg-stone-800";
                        if(project.id === projectsState.selectedProjectId){
                            cssClasses +='bg-stone-800 text-stone-200'
                        }else{
                            cssClasses +="text-stone-400";
                        }

                        return <li key={project.id}>
                            <button onClick={()=>handelSelectProject(project.id)} className={cssClasses}>{project.title}</button>
                        </li>
                    })}
                </ul>
            </aside>
        </>
    );
}  