import { useState } from "react";
import bg from "./assets/pattern-bg-desktop.png";
import arrowIcon from "./assets/icon-arrow.svg";
import Map from "./components/Map";
import Cart from "./components/Cart";

function App() {
  const [ip, setIP] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const API_KEY = import.meta.env.VITE_IP_GEO_API;

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);
      setError(null);

      const res = await fetch(
        `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}&ipAddress=${ip}`,
      );

      if (!res.ok) {
        throw new Error("Failed to fetch IP data");
      }

      const result = await res.json();
      console.log(result);
      setData(result);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* HEADER / BG SECTION */}
      <div className="relative w-full h-80 md:h-96 flex flex-col items-center justify-center">
        {/* Background Image */}
        <img
          src={bg}
          alt="background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Title + Search */}
        <div className="relative z-10 text-white text-center px-4">
          <h1 className="text-2xl md:text-3xl font-bold mb-4">
            IP Address Tracker
          </h1>

          <form className="flex" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Search for any IP address or domain"
              className="w-80 max-w-full px-4 py-3 rounded-l-lg focus:outline-none text-black bg-white"
              value={ip}
              onChange={(e) => setIP(e.target.value)}
            />

            <button
              type="submit"
              className="flex items-center justify-center bg-black px-4 py-3 rounded-r-lg"
            >
              <img src={arrowIcon} alt="arrow" className="w-4 h-4" />
            </button>
          </form>
        </div>

        {/* INFO CARD */}
        {!loading ? (
          <div
            className="
            absolute
            left-1/2
            top-full
            -translate-x-1/2
            -translate-y-1/2
            z-20
            max-w-4xl
            w-[95%]
            bg-white
            rounded-xl
            shadow-xl
            p-6
            flex
            flex-col md:flex-row
            justify-between
          "
          >
            {/* IP */}
            <Cart label="IP ADDRESS" value={data?.ip} showBorder={true} />

            {/* LOCATION */}
            <Cart
              label="LOCATION"
              value={data?.location.city}
              showBorder={true}
            />

            {/* TIMEZONE */}
            <Cart
              label="TIMEZONE"
              value={data?.location.timezone}
              showBorder={true}
            />

            {/* ISP */}
            <Cart label="ISP" value={data?.isp} showBorder={false} />
          </div>
        ) : (
          <h1>loading...</h1>
        )}
      </div>

      {/* MAP */}
      <div className="flex-1 z-0">
        {error ? (
          <h1>Error...</h1>
        ) : (
          <Map
            lat={data?.location?.lat}
            lon={data?.location?.lng}
            city={data?.location?.city}
          />
        )}
      </div>
    </div>
  );
}

export default App;
