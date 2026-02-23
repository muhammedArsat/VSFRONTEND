import { useState } from "react";
import { useApp } from "../../../contexts/AppContext";
import { getBestSlotsApi } from "../apis/bestSlots.api";

export default function useBestSlots() {
  const { executeApi, loading, error } = useApp();

  const [slots, setSlots] = useState([]);

  const fetchBestSlots = async (params) => {
    const res = await executeApi(() => getBestSlotsApi(params));

    setSlots(res.data);
  };

  const clearSlots = () => setSlots([]);

  return {
    slots,
    loading,
    error,
    fetchBestSlots,
    clearSlots,
  };
}
