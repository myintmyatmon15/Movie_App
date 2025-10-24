import React from "react";
import { Card } from "flowbite-react";
import { Link } from "react-router";

const MovieCard = ({ movie }) => {
  const result=(movie.vote_average)
  const value=result.toFixed(1);
  
  return (
    <div>
      <div className="max-w-sm">
        <Link to={`/movies/details/${movie.id}`}>
          <Card
            className="max-w-sm"
            imgAlt="Meaningful alt text for an image that is not purely decorative"
            imgSrc={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`}
          >
            <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
              {movie.title}
            </h5>
            <p className="font-normal text-white">
              {movie.overview.slice(0,130)}
            </p>
            <div>
              <span>
                <div className="flex items-center">
                  <svg
                    className="w-4 h-4 text-yellow-300 me-1"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    viewBox="0 0 22 20"
                  >
                    <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
                  </svg>
                  
                  <p className="ms-1 text-sm font-medium text-white">
                    {value}
                  </p>
                    <i className="ms-10 fa fa-calendar me-1 text-green-400" aria-hidden="true"></i>
                     <p className="ms-1 text-sm font-medium text-white">
                      {movie.release_date}
                     </p>
                    
                  
                </div>
              </span>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
};

export default MovieCard;
