import React, { useEffect, useState } from "react";
import ModelsHero from "../components/ModelsHero";
import VehicleModels from "../components/VehicleModels";
import Booking from "../components/Booking";
import axios from "axios";
import SuccessPopup from "../components/ui/SuccessPopup";

const Models = () => {
  const [models, setModels] = useState([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchData() {
      const { data } = await axios.get(
        "https://car-rental-api.up.railway.app/car"
      );
      setModels(data.data);
    }
    fetchData();
  }, []);

  return (
    <>
      <SuccessPopup successOpen={successOpen} />
      <Booking
        models={models}
        bookingOpen={bookingOpen}
        setBookingOpen={setBookingOpen}
        selectedModel={selectedModel}
        setSelectedModel={setSelectedModel}
        setSuccessOpen={setSuccessOpen}
      />
      <ModelsHero />
      <VehicleModels
        models={models}
        setModels={setModels}
        setBookingOpen={setBookingOpen}
        setSelectedModel={setSelectedModel}
      />
    </>
  );
};

export default Models;
