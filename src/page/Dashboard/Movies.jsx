import React from "react";
import Carousel from "../../components/Carousel";
import TopTrendingHolder from "../../components/TopTrending";
import TopRatingHolder from "../../components/TopRatingHolder";
import PopularHolder from "../../components/Popular";
import SeriesMovies from "../../components/SeriesMovies";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Movies = () => {
  const navigate = useNavigate();

  const handleSelect = (movie) => {
    navigate(`/E-Moive/movie/${movie.id}`);
  };

  return (
    <Container>
      <Carousel />
      <TopTrendingHolder onSelect={handleSelect} />
      <TopRatingHolder onSelect={handleSelect} />
      <PopularHolder onSelect={handleSelect} />
      <SeriesMovies onSelect={handleSelect} />
    </Container>
  );
};
export default Movies;
const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
`;
