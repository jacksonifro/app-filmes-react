import './header.css';
import { Link } from 'react-router-dom';
import { FaFilm } from 'react-icons/fa'; 


function Header() {
    return (
        <header>
            <Link className="logo" to="/">
                Prime Flix
            </Link>
            <Link className="favoritos" to="/favoritos">
                <FaFilm size={16} color="#000000ff" />
                Meus Filmes
            </Link>
        </header>
    )
}

export default Header;