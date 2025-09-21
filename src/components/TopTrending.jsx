import React from "react";
import { TopTrending } from "./movie_data_full";
import styled from "styled-components";
const TopTrendingHolder = ({ onSelect }) => {
  return (
    <Container>
      <article>
        <h2>Top Trending</h2>
        <section>
          {TopTrending.map((movie) => (
            <div
              key={movie.id}
              className="card"
              onClick={() => onSelect(movie)}
            >
              <img src={movie.image} />
              <h2>{movie.title}</h2>
            </div>
          ))}
        </section>
      </article>
    </Container>
  );
};

export default TopTrendingHolder;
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
  margin-top: 3rem;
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
      flex-wrap: wrap;
      gap: 2rem;
      width: 100%;
      height: 100%;
      justify-content: center;
      .card {
        display: flex;
        flex-direction: column;
        width: 20%;
        height: 100%;
        align-items: center;
        transition: all 350ms ease-in-out;

        &:hover {
          transform: scale(1.1);
        }
        img {
          border-radius: 1rem;
          width: 200px;
          height: 300px;
          cursor: pointer;
        }
      }
    }
  }
`;
