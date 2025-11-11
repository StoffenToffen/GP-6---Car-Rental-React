import React, { useEffect, useState } from "react";
import Model from "./ui/Model";
import ModelSkeleton from "./ui/ModelSkeleton";

const VehicleModels = ({
  models,
  setModels,
  setBookingOpen,
  setSelectedModel,
}) => {
  const [sort, setSort] = useState("");

  useEffect(() => {
    function sortModels() {
      if (sort === "HIGH_TO_LOW") {
        setModels(
          models.slice().sort((a, b) => b.per_day_price - a.per_day_price)
        );
      } else if (sort === "LOW_TO_HIGH") {
        setModels(
          models.slice().sort((a, b) => a.per_day_price - b.per_day_price)
        );
      } else if (sort === "RATING") {
        setModels(models.slice().sort((a, b) => b.rating - a.rating));
      }
    }
    sortModels();
  }, [sort]);

  return (
    <section id="models">
      <div className="container">
        <div className="row models__row">
          <div className="models__header">
            <h2 className="models__header__title">Vehicle Models</h2>
            <select
              onChange={(event) => setSort(event.target.value)}
              value={sort}
              className="models__header__sort"
            >
              <option
                value=""
                disabled
                className="models__header__sort__option"
              >
                Sort
              </option>
              <option
                value="HIGH_TO_LOW"
                className="models__header__sort__option"
              >
                Price (High to Low)
              </option>
              <option
                value="LOW_TO_HIGH"
                className="models__header__sort__option"
              >
                Price (Low to High)
              </option>
              <option value="RATING" className="models__header__sort__option">
                Rating
              </option>
            </select>
          </div>
          <div className="models__list">
            {models.length > 0
              ? models.map((model) => (
                  <Model
                    model={model}
                    key={model.id}
                    setBookingOpen={setBookingOpen}
                    setSelectedModel={setSelectedModel}
                  />
                ))
              : new Array(20)
                  .fill(null)
                  .map((_, index) => <ModelSkeleton key={index} />)}
          </div>
        </div>
      </div>
    </section>
  );
};

export default VehicleModels;
