import React, {useRef } from "react";
import { useDispatch } from "react-redux";
import { api, api_key } from "../api";
import { fetchMovies } from "../redux/action/movies";
const Header = () => {
  const movieName = useRef('');
  const dispatch = useDispatch();

  const searchMovie = async () => {
    if (movieName.current.value !== '') {
      const res = await api.get(
      `/search/movie?query=${movieName.current.value}&api_key=${api_key}`
    );
    dispatch(fetchMovies(res.data.results));
  }
    else{
      const res=await api.get(`/movie/now_playing?api_key=${api_key}`)
      dispatch(fetchMovies(res.data.results))
    }
  };
  return (
    <>
      <nav className="bg-white border-gray-200 dark:bg-gray-500">
        <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
          <a
            href="https://flowbite.com/"
            className="flex items-center space-x-3 rtl:space-x-reverse"
          >
            <img
              src="https://is3-ssl.mzstatic.com/image/thumb/Purple124/v4/2c/e6/9c/2ce69c27-3430-cd72-d954-5dad69956bfb/source/512x512bb.jpg"
              className="size-12 rounded-3xl"
              alt="Flowbite Logo"
            />
            <span className="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">
              MOVIE BOX
            </span>
          </a>
          <form className="me-10 w-1/2">
            <label
              htmlFor="default-search"
              className="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white"
            >
              Search
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 start-0 flex items-center ps-3 pointer-events-none">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  aria-hidden="true"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 20 20"
                >
                  <path
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
                  />
                </svg>
              </div>
              <input
                type="search"
                id="default-search"
                ref={movieName}
                className="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-gray-50 focus:ring-yellow-500 focus:border-yellow-500 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-yellow-500 dark:focus:border-yellow-500"
                placeholder="Search..."
                required
              />
              <button
                type="button"
                onClick={()=>searchMovie()}
                className=" absolute end-2.5 bottom-2.5 bg-yellow-500 hover:bg-yellow-800 focus:ring-4 focus:outline-none focus:ring-yellow-300 font-medium rounded-full text-sm px-4 py-2 dark:bg-yellow-500-600 dark:hover:bg-yellow-700 dark:focus:ring-yellow-800"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </nav>
    </>
  );
};

export default Header;
