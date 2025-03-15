import React, { useEffect, useRef, useState } from 'react'
import './TitleCards.css'
import { Link } from 'react-router-dom';
import cards_data from '../../assets/cards/Cards_data'


const TitleCards = ({title, category}) => {
  const [moviesApi, setMoviesApi] = useState([])
  // const cardsRef = useRef()
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIzNjU5ZWU2YjVhNmQ0OTgyOWNlMTQwODgxYmM3M2FlMSIsIm5iZiI6MTczNTYzMzYzNy41MDMsInN1YiI6IjY3NzNhYWU1MmVmYmYzYjQxZDkyNzY5NiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.1RHeYUc3QNn6A-AuSMAWigPXkF9LKgAIWA5uuHRf9KA'
    }
  };
  
  // const handleWheel = (event)=>{
  //   event.preventDefault();
  //   cardsRef.current.scrollLeft += event.deltaY;
  // }
  useEffect(()=>{
    fetch(`https://api.themoviedb.org/3/movie/${category?category:"now_playing"}?language=en-US&page=1`, options)
    .then(res => res.json())
    .then(res => setMoviesApi(res.results))
    .catch(err => console.error(err));
    // cardsRef.current.addEventListener('wheel', handleWheel)
  },[])

  return (
    <div className='title-cards'>
      <h2>{title?title:"Popular on Netflix"}</h2>
      <div className="card-list">
         {moviesApi.map((movie, index)=>{
          return <Link to={`/player/${movie.id}`} className="card" key={index}>
            <img src={`https://image.tmdb.org/t/p/w500${movie.backdrop_path}`} alt="" />
            <p>{movie.original_title}</p>
          </Link>
        })}
      </div>
    </div>
  )
}

export default TitleCards
