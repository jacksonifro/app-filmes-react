import axios from "axios";

const api = axios.create({
    baseURL: 'https://api.themoviedb.org/3'
});


export default api;


//BASE DA URL: https://api.themoviedb.org/3/movie/now_playing?api_key=28cea53a67bf8d62b9335ab1e32b9a80&language=pt-BR
//EXEMPLO API: //BASE DA URL: https://api.themoviedb.org/3/movie/now_playing?api_key=28cea53a67bf8d62b9335ab1e32b9a80&language=pt-BR
