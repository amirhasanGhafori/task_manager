import React from 'react'
import { forwardRef, useImperativeHandle, useRef } from 'react'
import { createPortal } from 'react-dom'
const Modal = forwardRef(function Modal({ children , bottonCaption}, ref) {
    const dialog = useRef();
    useImperativeHandle(ref, () => {
        return {
            open: () => {
                dialog.current.showModal();
            },
        }
    });

    return createPortal(
        <dialog ref={dialog} className='backdrop:bg-stone-900/90 p-4 rounded-lg mx-auto my-auto'>
            {children}
            <form method="dialog" className='mt-8'>
                <button className='w-24 p-2 rounded-lg bg-red-400 border-red-500 text-white'>{bottonCaption}</button>
            </form>
        </dialog>,
        document.getElementById('modal-root'))
}
);

export default Modal;
