'use client'
import { useEffect } from "react";
import ChatBubble from "./chatbubble";
import useMessages from "./messageState";
// dummy data for messages 
const messages1 = [
    {name:"chris",message:"hey how are you",time:"12:00",order:1},
    {name:"chris",message:"can you eat bananas?",time:"12:30",order:3}
]
const user_messages= [
    {name:"larry",message:"Hi,im doing great",time:"12:02",order:2},
    {name:"larry",message:"yes! I love bananas",time:"12:35",order:4}
]

// now we need to merge the two list based by order and display them with the bubble component
// will merge them then sort 
const combinedList = (sender_message:any,user_messages:any) =>{
    const newList = [...sender_message,...user_messages];
    let pointer1 = 0
    let pointer2 = 1
    function swapObjects(arr:any, index1:any, index2:any) {
  [arr[index1], arr[index2]] = [arr[index2], arr[index1]];
}
    while (pointer2<newList.length){
        if (newList[pointer1].order > newList[pointer2].order){
            //swap 
            swapObjects(newList,pointer1,pointer2);
        }
        pointer1++;
        pointer2++
    }
    return newList
} 

export default function MessageList(prop:any){
const messageList : any[] = combinedList(messages1,user_messages)
const {messages,set_messages} = useMessages()
useEffect(()=>{
 set_messages(messageList)   
},[])

    return(
        <>
    <div className="space-y-6" >
        {messages.map((message,i) =>{
            return (
            <ChatBubble key={i} name={message.name} message={message.message} time={message.time}></ChatBubble>
            )
            })}
    </div>
        </>
    )
}