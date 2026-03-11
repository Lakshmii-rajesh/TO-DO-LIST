import React, { useState } from 'react'
import Task2 from './task2'
import { useRef } from 'react'

function Task1() {
    const inputref = useRef();
    const [tasks, setTask] = useState(
        [
            {
                name: "A",
                status: false
            }, 
            {
                name: "B",
                status: false
            }
        ]
    )
    function valueChanger(index)
    {
        setTask(
            pr=>pr.map((items,ind)=>{
              return(ind==index)?{...items,status:!items.status}:items

            }
            
             )

            )
    } 
    function remove(index)
    {
        setTask(pr=>pr.filter((items,ind)=>ind!=index))
    }
    function createTask() {
        const value = (inputref.current.value)
        const obje = {
            name: value,
            status: false,
        }
        setTask([...tasks, obje])

    }
    return (

        <>
            <div className='bg-red-800 w-[500px] border-2 text-4xl  text-white justify-center flex items-center mt-[90px] ml-[400px] h-[100px]'>
                To-Do-List
            </div>
            <div className='flex mt-[50px] text-white  gap-4'>
                <input ref={inputref} type='text  ' placeholder='Enter the Task ' className='bg-red-800 text-4xl  p-5  ml-[400px] w-[350px] h-[80px] p'></input>
                <div onClick={createTask} className='bg-red-800 cursor-pointer w-[125px] border-2 h-[80px] text-6xl justify-center flex items-center'>+</div>
            </div>
            <div>
                {
                    tasks.map((task, ind) => (
                        <Task2 key={ind} name={task.name}  propss={ind} signal={task.status} functionnName={valueChanger} r={remove} />

                    )
                    )
                }
            </div>

        </>

    )
}

export default Task1
