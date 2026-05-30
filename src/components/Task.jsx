import React from 'react'
import NewTask from './NewTask'
import { useContext } from 'react'
import { ProjectContext } from '../store/task-manager-context'

const Task = () => {

    const {handelDeleteTask,projectsState} = useContext(ProjectContext);

    const tasks=projectsState.tasks.filter(task => task.projectId == projectsState.selectedProjectId)

    return (
        <div>
            <h2 className='text-2xl font-bold text-stone-700 mb-4'>Tasks</h2>

            <NewTask />


            {tasks.length === 0 && (
                <p className='text-stone-800 my-4'>This Project does not any task yet</p>
            )}

            {tasks.length > 0 && <ul className='p-4 mt-8 rounded-md bg-stone-100'>

                {tasks.map((task) => (
                    <li key={task.id} className='flex justify-between my-10 bg-stone-400 p-4 rounded-lg'>
                        <span>{task.text}</span>
                        <button className='text-stone-700 hover:text-red 500 cursor-pointer' onClick={()=>handelDeleteTask(task.id)}>Clear</button>
                    </li>
                ))}

            </ul>}

        </div>
    )
}

export default Task
