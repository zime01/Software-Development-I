import { Form, useLoaderData } from "react-router-dom";
import { getAllHotels } from "../services/apiHotels";
import SearchHotelsCard from "./SearchHotelsCard";
import { useEffect, useState } from "react";
import axios from "axios";
import Select from "react-select";
//import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HiArrowRight } from "react-icons/hi2";
import { useDispatch } from "react-redux";
import { setCheckIn, setCheckOut } from "./datesSlice";

export default function SearchHotels() {
  const dispatch = useDispatch();

  const loaderData = useLoaderData();
  const [hotels, setHotels] = useState(
    Array.isArray(loaderData?.items) ? loaderData.items : []
  );
  const [cities, setCities] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCity, setSelectedCity] = useState(null);

  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const [capacity, setCapacity] = useState(1);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // function handleDateChange(dates) {
  //   const [start, end] = dates;

  //   setStartDate(start);
  //   setEndDate(end);
  //   //onDateChange({ from: start, to: end });
  // }

  useEffect(() => {
    if (loaderData) {
      setHotels(loaderData.items || []);
      setTotalPages(loaderData.totalPages || 1);
      setPage(loaderData.pageNumber || 1);
    }
  }, [loaderData]);

  useEffect(
    function () {
      if (search.length > 0) {
        axios
          .get(
            `http://localhost:5028/api/CitiesGetCitiesDynamically?query=${search}`
          )
          .then((res) => {
            const formattedCities = res.data.map((city) => ({
              label: city,
              value: city,
            }));
            setCities(formattedCities);
          })
          .catch((error) => console.error("Error fetching cities", error));
      }
    },
    [search]
  );

  console.log(cities);

  //setHotels(useLoaderData());
  console.log(hotels);

  console.log(selectedCity);
  console.log(startDate, endDate);
  console.log(capacity);

  // function formatDate(date) {
  //   if (!date) return null;

  //   const month = String(date.getMonth() + 1).padStart(2, "0");
  //   const day = String(date.getDate()).padStart(2, "0");
  //   const year = date.getFullYear();

  //   return `${month}/${day}/${year}`;
  // }

  function validate() {
    if (!selectedCity || !startDate || !endDate || capacity < 1) {
      alert("Please fill out fields correctly");
      return false;
    }
    return true;
  }

  async function fetchHotels(p = 1) {
    try {
      let res;
      if (selectedCity || startDate || endDate || capacity > 1) {
        // filtered hotels
        res = await axios.get(
          `http://localhost:5028/api/HotelsGetFilteredHotels`,
          {
            params: {
              CityName: selectedCity,
              Capacity: capacity,
              DateFrom: startDate,
              DateTo: endDate,
              PageNumber: p,
              PageSize: 5,
            },
          }
        );
      } else {
        // all hotels (initial load)
        res = await axios.get(`http://localhost:5028/api/HotelsGetAll`, {
          params: { pageNumber: p, pageSize: 5 },
        });
      }

      setHotels(res.data.items || []);
      setPage(res.data.pageNumber || p);
      setTotalPages(res.data.totalPages || 1);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();

    if (!validate()) return;

    setHotels([]);
    fetchHotels(1); // start always from first page
    // try {
    //   const res = await axios.get(
    //     `http://localhost:5028/api/Hotels/GetFilteredHotels`,
    //     {
    //       params: {
    //         CityName: selectedCity,
    //         Capacity: capacity,
    //         DateFrom: startDate,
    //         DateTo: endDate,
    //         PageNumber: 1,
    //         PageSize: 5,
    //       },
    //     }
    //   );
    //   setHotels(res.data);
    // } catch (error) {
    //   console.error(error);
    // }
  }

  //console.log(handleSubmit());

  const customStyles = { control: (base) => ({ ...base, padding: "6px" }) };

  return (
    <div className="">
      <div className="bg-[#003262] pb-8">
        <Form onSubmit={handleSubmit}>
          <div className="max-w-[75rem] my-0 mx-auto grid grid-cols-[1.5fr,1fr,1fr,1fr,1fr] items-center  ">
            <Select
              styles={customStyles}
              className="w-full text-[#0464e3] "
              options={cities}
              onInputChange={(value) => setSearch(value)}
              onChange={(selected) => setSelectedCity(selected?.value)}
              placeholder="Search cities"
              isClearable
              required
            />

            {/* <DatePicker
              className="react-datepicker-wrapper max-w-full box-border p-3 border-r-2 border-[#333]"
              selected={startDate}
              onChange={handleDateChange}
              startDate={startDate}
              endDate={endDate}
              selectsRange
              isClearable
              placeholderText="Select date range"
              /> */}
            <div className="bg-white border-r-[1px] border-[#003262] p-[11px]">
              <label htmlFor="startDate">From </label>
              <input
                className="text-[#0464e3] "
                type="date"
                id="startDate"
                value={startDate}
                onChange={(e) => {
                  setStartDate(e.target.value);
                  dispatch(setCheckIn(e.target.value));
                }}
                required
              />
            </div>
            <div className="bg-white  border-r-[1px] border-[#003262] p-[11px]">
              <label htmlFor="endDate">To </label>
              <input
                className="text-[#0464e3]"
                placeholder="from"
                type="date"
                id="endDate"
                value={endDate}
                onChange={(e) => {
                  setEndDate(e.target.value);
                  dispatch(setCheckOut(e.target.value));
                }}
                required
              />
            </div>

            <div className="bg-white p-3 border-r-[1px] border-[#003262]">
              <label>Guests: </label>
              <input
                className="text-[#0464e3] font-bold"
                type="number"
                id="numPeople"
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
                min={1}
                max={10}
                required
              />
            </div>
            <button
              className=" p-3 rounded text-xl text-white bg-[#0464e3]"
              //onClick={handleClickSearch}
            >
              Search hotels <HiArrowRight className="inline" />
            </button>
          </div>
        </Form>
      </div>
      <div className=" bg-[#ecf3fa]">
        <div className="max-w-[75rem]  my-0 mx-auto pt-4">
          All taxes and fees included | {hotels.length} results{" "}
        </div>
        {hotels.map((h) => (
          <SearchHotelsCard key={h.hotelID} hotel={h} />
        ))}
      </div>
      {/* PAGINATION */}
      <div className="flex gap-4 justify-center py-4">
        <button
          className="px-4 py-2 bg-[#0464e3] text-white rounded disabled:opacity-50"
          disabled={page === 1}
          onClick={() => fetchHotels(page - 1)}
        >
          Prev
        </button>
        <span className="font-bold">
          Page {page} of {totalPages}
        </span>
        <button
          className="px-4 py-2 bg-[#0464e3] text-white rounded disabled:opacity-50"
          disabled={page === totalPages}
          onClick={() => fetchHotels(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export async function loader() {
  return await getAllHotels();
}
