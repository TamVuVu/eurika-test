import React, { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { format } from "date-fns";
import axios from "axios";
import { intensityMap } from "./constant";

import "react-datepicker/dist/react-datepicker.css";
function App() {
  const [startDate, setStartDate] = useState(new Date());
  const [records, setRecords] = useState({})
  const endpoint = "https://api.carbonintensity.org.uk/intensity"

  const handleSelectDate = async (date) => {
    const formatDate = format(date, "yyyy-MM-dd")
    const carbonIntensity = (await axios.get(endpoint + '/' + formatDate)).data;
    const formatResponse = { ...carbonIntensity.data[0].intensity, index: intensityMap[carbonIntensity.data[0].intensity.index] }
    records[formatDate] = formatResponse
    setRecords(records)
    setStartDate(date);
  }

  useEffect(() => {
    // const selectedDate = 
  }, [])
  return (
    <div style={{ padding: "20px" }}>
      <h1>Carbon Intensity Index</h1>
      <div>Choose date</div>
      <DatePicker selected={startDate} onChange={(date) => handleSelectDate(date)} />

      <div>
        {JSON.stringify(records)}
      </div>
    </div>
  );
}

export default App;