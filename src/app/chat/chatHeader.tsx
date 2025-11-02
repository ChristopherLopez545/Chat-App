// dummy data : later we will make an api to fetch data
const friend = [{name:"Chris", status:true}]

export default function MessageHeader()
{
    return (
        <>
    <div className="flex items-center justify-center h-full">
        <div className="flex gap-2 flex-row items-center ">
            {friend.map((person,i)=>{
                return(
                    <div key={i}className=" flex gap-2 flew-row">
                        <p key = {i}>{person.name}</p>
                        <p className={person.status ? "text-green-500": "text-red-400"}>{person.status ? "Online": "Offline"}</p>
                    </div>
                    
                )
            })}
        </div>
    </div>
        </>
    )
}