import { useEffect, useState } from 'react';
import './favorito.css';
import { Link }from 'react-router-dom';
import { toast } from 'react-toastify';
import { FaTrash, FaInfoCircle  } from 'react-icons/fa';

function Favoritos() {
    const [filmes, setFilmes] = useState([]);

    useEffect(() => {
        const minhaLista = localStorage.getItem("@primeflix"); //recupera a lista de filmes do local storage
        setFilmes(JSON.parse(minhaLista) || []); //atualiza o estado com a lista recuperada, ou um array vazio se nao houver nada
    }, []);


    function excluirFilme(id) {
        let filtroFilmes = filmes.filter((filme) => { //filmes que nao tem o ID igual ao que foi passado para exclusao
            return (filme.id !== id);  //retorna true para os filmes que serao mantidos na lista
        });
        setFilmes(filtroFilmes);
        localStorage.setItem("@primeflix", JSON.stringify(filtroFilmes)); //atualiza o local storage com a nova lista   
        toast.success("Filme removido com sucesso!");  //exibe a mensagem de sucesso
        }  
    

    return (
        <div className='meus-filmes'>
            <h1>Meus Filmes</h1>

            {filmes.length === 0 && <span>Você não possui nenhum filme salvo :(</span>} {/* se a lista estiver vazia exibe a mensagem */}

        <ul>
            {filmes.map((filme) => {
                return (
                    <li key={filme.id}> 
                        {filme.poster_path ?
                            <img className="icone-imagem" src={`https://image.tmdb.org/t/p/original/${filme.poster_path}`} alt={filme.title} />
                            :
                            <div className='sem-imagem'>Sem Imagem</div>
                        }
                        <span>{filme.title}</span>

                        <div className="acoes">
                            <Link className="btn-ver" to={`/filme/${filme.id}`}><FaInfoCircle /> Ver detalhes</Link>
                            <button className="btn-remover" onClick={()=>excluirFilme(filme.id)}><FaTrash /> Remover</button>
                        </div>
                    </li>
                )
            })}
        </ul>

        </div>
    )
}

export default Favoritos;