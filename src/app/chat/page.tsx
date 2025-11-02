import MessageHeader from "./chatHeader"
import ChatBubble from "./chatbubble"
import MessageList from "./messageList"
import MessageBox from "./messageBox"
import useMessages from './messageState'
export default function Page(){
    return(
        <>
         <MessageHeader></MessageHeader>
         <div className="flex items-center justify-center h-full" >
            <MessageList ></MessageList>
            <MessageBox></MessageBox>
         </div>
        </>
           )
}