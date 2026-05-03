import { Form, useLoaderData, useRouteLoaderData } from "react-router";
import type { User } from "../components/StateTest";



export function UserPage() {

    const users = useLoaderData() as User[];



  return (
    <div>

        <Form method="post" action="/users">
        <input 
            name="id" 
            type="text" 
            placeholder="Search ..."
        />
        <button type="submit">Search</button>
        </Form>

        {users && users.map((user,index)=> <li key={index}>{user.email}{index}</li> )}
    </div>
  )
}

export default UserPage