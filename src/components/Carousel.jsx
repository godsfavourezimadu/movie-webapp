import React from "react";

import { movieData } from "../components/movie_data_full";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import styled from "styled-components";
import { useState, useEffect } from "react";

const Carousel = () => {
  const [current, setCurrent] = useState(0);
  const MoviesPerPage = 4;
  const total = movieData.length;
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev === total - 1 ? 0 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, [total]);

  const next = () => {
    setCurrent((next) => (next + 1) % total);
  };
  const prev = () => {
    setCurrent((prev) => (prev - 1 + total) % total);
  };
  const display = [];
  for (let i = 0; i < MoviesPerPage; i++) {
    const index = (current + i + total) % total;
    display.push(movieData[index]);
  }
  return (
    <Container>
      <button onClick={prev}>
        <IoIosArrowBack />
      </button>
      <article>
        <h2>All Movies</h2>
        <section>
          {display.map((movie, index) => (
            <div key={index} className="card">
              <img src={movie.image} />
              <h2>{movie.title}</h2>
            </div>
          ))}
        </section>
      </article>
      <button onClick={next}>
        <IoIosArrowForward />
      </button>
    </Container>
  );
};

export default Carousel;

const Container = styled.div`
  max-width: 100%;
  height: max-content;
  display: flex;
  justify-content: center;
  overflow-y: hidden;
  align-items: center;
  gap: 1rem;
  background-color: #0f0f0f;
  color: white;
  border-radius: 2rem;

  button {
    height: 15vh;
    font-size: larger;
    background-color: gray;
    border: none;
    padding: 0.2rem;
    color: aliceblue;
    border-radius: 0.3rem;
    cursor: pointer;
    &:hover {
      background-color: #999898;
    }
  }
  article {
    width: 90%;
    height: 30rem;
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 2rem 0;
    section {
      display: flex;
      overflow-x: hidden;
      overflow-y: hidden;
      background-color: #0f0f0f;
      gap: 2rem;
      width: 100%;
      height: 100%;
      .card {
        display: flex;
        flex-direction: column;
        width: 25%;
        height: 100%;
        align-items: center;

        img {
          border-radius: 1rem;
          width: 200px;
          height: 300px;
        }
      }
    }
  }
`;
