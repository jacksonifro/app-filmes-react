import { useEffect, useState }from 'react';
import api from '../../services/api';
import { Link } from 'react-router-dom';
import './home.css';

function Home(){           //o UseState e o UseEffect sempre fica na funcao do objeto antes do RETURN
    const [filmes, setFilmes] = useState([]);  //cria o objeto Filme com useState
    const [loading, setLoading] = useState(true);

    useEffect(()=>{    //cria uma funcao para carregar os objetos com useEffect

        async function loadFilmes() {                                    //async cria um tipo de funcao ASSINCRONA, ou seja, que depende de uma execução não sincrona.
            const response = await api.get('movie/now_playing', {        // AWAIT define a aplicação espera o método GET do objeto API (importado do service API) ser executado para continuar. 
                params:{                                                 // movie/now_paying é o END POINT da api. ou seja, o que ele esta buscando após a URL base da api.
                    api_key: "28cea53a67bf8d62b9335ab1e32b9a80",         //nessa api é obrigatorio passar a key para usar a api e acessar um end point.
                    language: "pt-BR",
                    page: 1
                }
            })
            //console.log(response.data.results)
            setFilmes(response.data.results.slice(0,20))
            setLoading(false);  //após carregar os filmes, o loading passa a ser FALSE
        }

        loadFilmes();

    }, [])

    if(loading){    //verifica se o useState loading é TRUE e mostra a mensagem de carregamento 
        return(
            <div className='loading'>
                <h2>Carregando filmes...</h2>
            </div>
        )
    }

    return(
        <div className='container'>
            <div className='lista-filmes'>
                {filmes.map((filme)=>{
                    return(
                        <article key={filme.id}>    
                            <strong>{filme.title}</strong>
                            <img src={`https://image.tmdb.org/t/p/original/${filme.poster_path}`} alt={filme.title}/>
                            
                            <Link to={`/filme/${filme.id}`}>Acessar</Link>
                        </article>
                )
                })}
            </div>
        </div>
    )
}

export default Home;


//article é um elemnto html ideal para CARDs
//strong é uma uma formatacao do article para NEGRITO