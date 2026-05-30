import React, { useRef } from 'react'
import Input from './Input'
import Modal from './Modal';
import { ProjectContext } from '../store/task-manager-context'
import { useContext } from 'react'

const NewProject = () => {

    const {handelAddProject,handelCancelAddProject} = useContext(ProjectContext)
    const modal = useRef();
    const titleRef = useRef();
    const descriptionRef = useRef();
    const dueDateRef = useRef();


    function handelSave() {
        const enteredTitle = titleRef.current.value;
        const enteredDescription = descriptionRef.current.value;
        const enteredDueDate = dueDateRef.current.value;

        //Validation
        if (enteredTitle.trim() === '' || enteredDescription.trim() === '' || enteredDueDate.trim() === '') {
            modal.current.open();
            return;
        }


        handelAddProject({
            title: enteredTitle,
            description: enteredDescription,
            dueDate: enteredDueDate
        });

    }//Handel save


    return (
        <>
        <Modal ref={modal} bottonCaption="Got It">
            <h2 className='font-bold mb-4'>Invalid Input</h2>
            <p className='text-stone-500'>Oops...looks like you forgot to enter a value.</p>
            <p className='text-stone-600 mt-1'>please make sure ou provide a valid value for every input field.</p>
        </Modal>
            <div className='w-[35rem]  mt-16 '>
                <menu className='flex items-center justify-end gap-4 my-4'>
                    <li><button onClick={handelCancelAddProject} className='text-stone-800 hover:text-stone-950 cursor-pointer'>Cancel</button></li>
                    <li><button onClick={handelSave} className='px-6 py-2 rounded-md bg-stone-800 text-stone-50 hover:bg-stone-950  cursor-pointer'>Save</button></li>
                </menu>
                <div>
                    <Input type="text" ref={titleRef} label="Title" />
                    <Input ref={descriptionRef} label="Description" textarea />
                    <Input type="date" ref={dueDateRef} label="Due Date" />
                </div>
            </div>
        </>
    )
}

export default NewProject
