import { useEffect, useState } from 'react'
import type { ComponentType } from 'react'
import SearchBar from "../SearchBar/SearchBar";
import type { Movie } from '../../types/movie';;
import MovieGrid from '../MovieGrid/MovieGrid';
import Loader from '../Loader/Loader';
import { Toaster } from 'react-hot-toast';
import toast from 'react-hot-toast';
import ErrorMessage from '../ErrorMessage/ErrorMessage';
import { searchMovies } from '../../services/movieService';
import MovieModal from '../MovieModal/MovieModal';
import { useQuery, keepPreviousData } from "@tanstack/react-query";
import ReactPaginateModule from 'react-paginate';
import type { ReactPaginateProps } from 'react-paginate';
import css from './App.module.css'

type  ModuleWithDefault <T> = { default : T };

const ReactPaginate = (
  ReactPaginateModule as unknown as ModuleWithDefault<ComponentType<ReactPaginateProps>>
).default;

export default function App() { 
 const [query, setQuery] = useState<string>(""); 
 const [selectMovie, setSelectMovie] = useState<Movie | null>(null); 
 const [page, setPage] = useState<number>(1)


  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['movies', query, page],
    queryFn: () => searchMovies(query, page),
    enabled: query.length > 0,
    placeholderData: keepPreviousData,
  });  

  useEffect(() => {
  if (isSuccess && data?.results?.length === 0) {
    toast.error("No movies found for your request");
  }
}, [data, isSuccess, query]);

const handleSearch =  (newQuery: string) => {
  if (newQuery === query) return;
    setQuery(newQuery);
    setPage(1);
  };
const movies = data?.results ?? [];

 const totalPages = data?.total_pages || 0;
 /*const { data } = useQuery(...);
 /*const movies = data?.results ?? [];
  }*/

 return (
  <>
    <Toaster position='top-right' />      
    <SearchBar onSubmit={handleSearch} />

     {isLoading && <Loader />}
      {isError && <ErrorMessage />}

      {movies.length > 0 && (
        <MovieGrid movies={movies}
          onSelect={setSelectMovie} />
      )}
      {totalPages > 1 && (
        <ReactPaginate
            pageCount={Number(totalPages) || 0}
            pageRangeDisplayed={5}
            marginPagesDisplayed={1}
            onPageChange={(event: { selected: number }) => {
                onChange(event.selected + 1);
            }}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
        />
          )}             
          
       {selectMovie && (
        <MovieModal
          movie={selectMovie}
          onClose={() => setSelectMovie(null)}
        />
       )}
          </>
      );
}
    
    
    

































