import React from 'react';
import { forwardRef } from 'react';

const Input = forwardRef(function Input({ label , textarea ,...props},ref){
    const classes = "w-full focus:border-stone-300 bg-stone-100 border border-stone-200 rounded-lg py-0.5 resize-none";
    return (
        <p className='flex flex-col gap-1 my-4'>
            <label className='text-sm font-bold uppercase text-stone-500'>{label}</label>
            {textarea ? <textarea ref={ref} className={classes} {...props} /> : <input ref={ref} className={classes} {...props} />}
        </p>
    )
})

export default Input
