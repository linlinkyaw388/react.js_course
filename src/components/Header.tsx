import { Link, NavLink } from "react-router"

function Header() {
  return (
    <header>
        <h2>React App</h2>
        <Link to={'/'}>Home</Link>
        <Link to={'/about'}>About</Link>
        <NavLink className={({isActive}) => (isActive ? "text-red-700" : '')} to={'/'}>
            NavLink Home 
        </NavLink>
        <Link to={'/user'}>Users</Link>
        
    </header>
  )
}

export default Header