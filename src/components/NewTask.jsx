import React, { useRef, useState,useContext } from 'react'
import { ProjectContext } from '../store/task-manager-context';

const NewTask = () => {
    const {handelAddTask} = useContext(ProjectContext);
    const [enteredTask, setEnteredTask] = useState('')

    function handelChange(event) {
        setEnteredTask(event.target.value);
    }

    function handelClick() {
        if (enteredTask.trim() == '') {
            return;
        }
        handelAddTask(enteredTask);
        setEnteredTask('');
    }
    return (
        <div className='flex items-center gap-4'>
            <input type="text" className='w-64 px-2 py-1 rounded-sm bg-stone-200 ' onChange={handelChange} value={enteredTask} />
            <button onClick={handelClick} className='text-stone-200 p-1.5 w-26 rounded-lg hover:text-stone-300 bg-stone-700 cursor-pointer'>Add Task</button>
        </div>
    )
}

export default NewTask
