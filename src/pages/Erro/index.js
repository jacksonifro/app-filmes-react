import { Link } from "react-router-dom";
import './erro.css';

function Erro(){
    return(
        <div className="not">
            <h1>404</h1>
            <h2>Opss... Página não encontrada!</h2>
            <Link to="/">Voltar para Home</Link>
        </div>
    )
}

export default Erro;