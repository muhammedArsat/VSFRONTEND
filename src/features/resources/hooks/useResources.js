import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../../contexts/AppContext";
import { getResourcesApi } from "../apis/resources.api";

export default function useResources() {
  const { executeApi, loading, error } = useApp();

  const [resources, setResources] = useState([]);

  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [mode, setMode] = useState("");

  const fetchResources = async () => {
    const res = await executeApi(() => getResourcesApi());
    setResources(res.data);
  };

  useEffect(() => {
    fetchResources();
  }, []);

  const filteredResources = useMemo(() => {
    return resources.filter((r) => {
      const matchesSearch =
        r.department?.name?.toLowerCase().includes(search.toLowerCase()) ||
        r.floor?.name?.toLowerCase().includes(search.toLowerCase());

      const matchesType = type ? r.type === type : true;
      const matchesMode = mode ? r.mode === mode : true;

      return matchesSearch && matchesType && matchesMode;
    });
  }, [resources, search, type, mode]);

  return {
    loading,
    error,
    filteredResources,
    search,
    setSearch,
    type,
    setType,
    mode,
    setMode,
  };
}
