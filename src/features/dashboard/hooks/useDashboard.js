import { useState } from "react";
import { useApp } from "../../../contexts/AppContext";
import { getRecommendationsApi } from "../apis/dashboard.api";

export default function useDashboard() {
  const { executeApi, loading, error } = useApp();

  const [recommendations, setRecommendations] = useState([]);

  const fetchRecommendations = async () => {
    const res = await executeApi(() => getRecommendationsApi());

    setRecommendations(res.data);
  };

  return {
    recommendations,
    loading,
    error,
    fetchRecommendations,
  };
}
