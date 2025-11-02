import {create} from 'zustand'

// since typescript doesnt know what thte store returns, it defaults to unknown

// const useMessages = create((set)=>({
//     // message list 
//     messages:[],
//     set_messages: (message_list:any[]) => set({messages:message_list}),
//     add_msg:(msg:string) => set((state:any) =>{
//         messages:[...state.messages,msg];
//     })
// }))

// the fix 
const useMessages = create<{
// define the type here 
messages:any[];
set_messages:(list:any[])=>void;
add_msg:(list:{}) => void;
}>((set) =>({
    messages:[],
    set_messages:(list) => set({messages:list}),
    add_msg:(list) => set((state:any)=>({ messages: [...state.messages, list] }))
}))

export default useMessages