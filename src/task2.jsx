import React from 'react';
import { IoClose } from "react-icons/io5";

function Task2({ name, signal, propss, functionnName, r }) {
    return (
        <>  
            <div className='w-[500px] h-[80px] text-2xl text-white border-2 bg-red-800 mt-[50px] ml-[400px] p-4 flex items-center justify-between '>
                <div className='flex gap-[60px]'>
                    <input
                        type='checkbox'
                        className='border-2 ml-6 gap-3'
                        checked={signal}
                        onChange={() => functionnName(propss)}
                    />
                    <div className='flex'>
                        <span className={signal ? "line-through" : ""}>{name}</span>
                    </div>
                </div>
                <div onClick={() => r(propss)} className='cursor-pointer'>
                    <IoClose size={40} />
                </div>
            </div>
        </>
    );
}

export default Task2;
