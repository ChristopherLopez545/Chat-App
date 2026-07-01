'use client'
import { use, useRef, useState } from "react"
import useDebouncedCallback from "use-debounced";
import useMessages from "./messageState";
import { PassThrough } from "stream";

async function testRegister(){
    const res = await fetch('/api/auth/register',{
        method: 'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
            email:"chrislopez124@gmail.com",
            password:'password123',
            name:'Chris',
            userName:"gatocute",
        })
    })
    const data = await res.json();
    console.log("Register Result ", res.status,data);
}

export default function MessageBox(){
    const inputElement = useRef<HTMLInputElement>(null);
// calling the add message function 
const {add_msg,messages} = useMessages();
   const [input,setInput] = useState('');
   const handleChange = (e:any)=>{
   setInput(e.target.value)
   // console.log(input)
   }
    return(
        <>
            <div className="mb-6">
                <label htmlFor="default-input" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Default input</label>
                <input placeholder="Enter Text" value={input} ref={inputElement} onKeyDown={(e)=>{
                if (e.key === "Enter"){
                    console.log(input)
                    const obj = {name:"larry",message:input,time:'12:45',order:5
                    }
                    testRegister();
                    add_msg(obj)
                    setInput('')
                    console.log(messages)
                }}}
                onChange={(e)=>{
                    handleChange(e)
                }}
                type="text" id="default-input" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500"/>
            </div>
        </>
    )
}