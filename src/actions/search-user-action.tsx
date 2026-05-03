import { request } from "http";
import type { ActionFunctionArgs } from "react-router";

                        //  form data နှင့်  request တူတူပါလာ
export const searchUserAction = async ({request} : ActionFunctionArgs)=>{

    const formData = await request.formData();
    const id = formData.get('id') as string;


            try{
                const res = await fetch(`https://jsonplaceholder.typicode.com/users${id}`);
                if (!res.ok)
                    throw new Error(`HTTP ${res.status}`);
                
                const data = await res.json();

                console.log(data);

            }catch (error){
                if(error instanceof DOMException)
                 return;
            }


}