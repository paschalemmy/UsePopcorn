import { StrictMode, useState } from "react";
import { createRoot } from "react-dom/client";
import StarRating from "./star-rating";
import "./index.css";
import App from "./App.jsx";

function Test() {
  const [movieRating, setMovieRating] = useState(0);
  return (
    <div>
      <StarRating
        color="blue"
        maxRating={10}
        onSetRating={setMovieRating}
      ></StarRating>
      <p>this movie was rated {movieRating} stars </p>
    </div>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <StarRating
      maxRating={5}
      messages={["terible", "Bad", "Okay", "Good", "Amazing"]}
    ></StarRating>
    <StarRating
      size={24}
      color="red"
      className="test"
      defaultRating={3}
    ></StarRating> */}
    {<App />}
    {/* <Test></Test> */}
  </StrictMode>
);
