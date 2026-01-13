import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './filme.css';
import api from '../../services/api';
import { toast } from 'react-toastify';
import { FaInfoCircle, FaSave } from 'react-icons/fa';
import { FiYoutube } from 'react-icons/fi';

function Filme() {
    const { id } = useParams();
    const [filme, setFilme] = useState({});
    const [loadFilme, setLoadFilme] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        //Aqui iria a chamada para API para buscar o filme pelo ID
        async function loadFilme() {        //cria uma funcao para carregar os objetos com useEffect
            await api.get(`/movie/${id}`, {   //usando TEMPLATE STRING para passar o ID na URL
                params: {
                    api_key: "28cea53a67bf8d62b9335ab1e32b9a80",         //nessa api é obrigatorio passar a key para usar a api e acessar um end point.
                    language: "pt-BR",
                }
            })
                .then((response) => {                    //caso a chamada seja bem sucedida
                    setFilme(response.data);
                    console.log(response.data);
                    setLoadFilme(false);
                })
                .catch(() => {                           //caso a chamada falhe
                    //console.log("Filme nao encontrado");
                    navigate("/", { replace: true });   //redireciona para a pagina inicial
                });
        }

        loadFilme();   ///  chama a funcao para carregar o filme    

        return () => {
            console.log("COMPONENTE DESMONTADO");
        }
    }, [id, navigate]);   

    function salvarFilme() {
        const minhaLista = localStorage.getItem("@primeflix");   //pega a lista do local storage

        let filmesSalvos = JSON.parse(minhaLista) || [];   //transforma a lista em um array de objetos ou inicia um array vazio

        const hasFilme = filmesSalvos.some((filmeSalvo) => filmeSalvo.id === filme.id);  //verifica se o filme ja esta salvo 
        
        if (hasFilme) {
            toast.warn("Esse filme já está na sua lista!");
            return;
        }
        filmesSalvos.push(filme);   //adiciona o filme na lista
        localStorage.setItem("@primeflix", JSON.stringify(filmesSalvos));   //salva a lista no local storage
        toast.success("Filme salvo com sucesso!");
    }       


    if (loadFilme) {
        return (
            <div className='filme-info'>
                <h1>Carregando detalhes do filme...</h1>
            </div>
        )
    }

    return (
        <div className='filme-info'>
            <h1>{filme.title}</h1>
            <img src={`https://image.tmdb.org/t/p/original/${filme.backdrop_path}`} alt={filme.title} />
            <h2>Sinopse</h2>
            <span>{filme.overview}</span>
            <strong>Avaliação: {filme.vote_average} / 10</strong>

            <div className='area-buttons'>
                <button onClick={salvarFilme}><FaSave /> Salvar</button>
                <button><a target="blank" rel="external" href={`https://www.youtube.com/results?search_query=${filme.title} Trailer`}><FiYoutube /> Trailer</a></button>
                <button><a target="blank" rel="external" href={`https://www.themoviedb.org/movie/${filme.id}`}><FaInfoCircle /> Mais Informações</a></button>
            </div>
        </div>
    )
}

export default Filme;


// O target="_blank" abre o link em uma nova aba