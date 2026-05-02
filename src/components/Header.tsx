import Button from "./Button";

interface HeaderProps{
    username?:string;
    point: number
}


function Header({username ,point}:HeaderProps) {
  return (
    <header>
        <h2>React App</h2>
        <p>React Intro</p>
        {username ? <p>username - {username}</p> :  <p>username not found</p> }
        {username && <p>username - {username}</p>}
        <p>HeaderText : {username}</p>
        <Button/>

        <p>current point - {point}</p>


    </header>
  )
}

export default Header