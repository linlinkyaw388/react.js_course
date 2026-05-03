import { useEffect, useState } from "react"
import Header from "./Header";
import { useFetch } from "../hooks/useFetch";

export interface User {
    id : number;
    name : string;
    email : string;
}


function StateTest() {
    // const [point,setpoint] =   useState(0);
    // const [users,setUsers] = useState<User[]>([]);
    // const [loading,setLoading] = useState(false);
    // const [error,setError] = useState<string | null >(null);

    // useEffect (()=>{

    //     const fetchUsers = async () =>{

    //         try{
    //             setLoading(true);
    //             const res = await fetch("https://jsonplaceholder.typicode.com/users");
    //             if (!res.ok){
    //                 throw new Error('faild to fetch');
    //             }
    //             const data : User[] = await res.json();
    //             setUsers(data);
    //         }catch (error){
    //             console.log(error);
    //             setError(error instanceof Error ? error.message : "unknown error");
    //         }finally{
    //             setLoading(false);
    //         }

    //     };

    //     fetchUsers();

    // },[]);

    // // useEffect(()=>{
    // //     alert('hello new hook')
    // // },[])
    // // const increasePoint = ()=>{
    // //     setpoint(point + 1);
    // // };
    // const increasePoint = ()=>{
    //     setpoint((prev)=>{
    //         return prev + 1;
    //     })
    // };

    // const decreasePoint = ()=>{
    //     if(point === 0) return;
    //     setpoint(point - 1);
    // };

    const {data : users,loading,error}= useFetch<User[]>("https://jsonplaceholder.typicode.com/users");


    if (loading){
        return <p>Loading ...</p>
    };

    if (error){
        return <p>Error : {error}</p>
    }

  return (
  <div>
    {/* <Header point={point} username="arkar"/> */}
    {/* <h2>point - {point}</h2>
    <button onClick={increasePoint} className="p-6">+</button>
    <button onClick={decreasePoint} className="p-6">-</button> */}

    {/* {users.map((user)=> <li>{user.email}</li> )};
    {users.map((user,index) => (
        <li key={index}>{user.email}{index}</li>
    ))} */}

    {users && users.map((user,index)=> <li key={index}>{user.email}{index}</li> )}

  </div>
)
}

export default StateTest