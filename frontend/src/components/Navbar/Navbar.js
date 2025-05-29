import { NavLink } from "react-router-dom";

export const Navbar = () => {

    const NavLinkStyles = ({isActive}) => {
        return{
            fontWeight: isActive ? 'bold' : 'normal',
            textDecoration: isActive ? 'underline' : 'none',
        }

    }


    return (
        <nav >
            <NavLink style={NavLinkStyles} to='/'>Home</NavLink>
            <NavLink style={NavLinkStyles} to='/about'>About Us</NavLink>
        </nav>
        
    )
}