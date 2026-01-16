import axios from "axios";
import { useEffect, useState } from "react";
import Header from "../components/Header";
import { TripCard } from "../components/TripCard";

function Home() {
  const [trips, setTrips] = useState([]);
  const [searchTrip, setSearchTrip] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const getData = async () => {
    try {
      setIsError(false);
      setIsLoading(true);
      const response = await axios(
        `http://localhost:4001/trips?keywords=${searchTrip}`
      );
      setTrips(response.data.data);
      setIsLoading(false);
    } catch (error) {
      setIsError(true);
    }
  };

  useEffect(() => {
    getData();
  }, [searchTrip]);

  // useEffect(() => {
  //   console.log("state trips:", trips);
  // }, [trips]);

  const handleTagClick = (tag) => {
    setSearchTrip((currentInput) => {
      if (!currentInput) return tag;
      const keyword = currentInput.split(" ");
      if (keyword.includes(tag)) {
        return currentInput;
      }
      return `${currentInput} ${tag}`;
    });
  };

  return (
    <>
      <div>
        <Header />
        <div className="flex flex-col items-center mt-10 w-full max-w-7xl mx-auto">
          <label className="self-start text-lg text-black mb-1">
            ค้นหาที่เที่ยว
          </label>
          <input
            type="text"
            value={searchTrip}
            placeholder="หาที่เที่ยวแล้วไปกัน ..."
            className="w-full text-center border-b border-gray-300  focus:outline-none py-2 text-xl text-gray-700 placeholder-gray-400 transition-colors"
            onChange={(event) => setSearchTrip(event.target.value)}
          ></input>
        </div>
        <div className="trip-list py-12 px-60">
          {trips.map((trip) => (
            <TripCard
              key={trip.eid}
              title={trip.title}
              description={trip.description}
              photos={trip.photos}
              tags={trip.tags}
              url={trip.url}
              tagClick={handleTagClick}
            />
          ))}
        </div>
      </div>
      {!isLoading && !isError && trips.length === 0 && (
        <h1 className="text-center text-3xl text-gray-600">ไม่พบทริป</h1>
      )}
    </>
  );
}

export default Home;
