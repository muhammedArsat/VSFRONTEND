import { useEffect, useMemo, useState } from "react";
import { useApp } from "../../../contexts/AppContext";

import {
  getResourcesApi,
  createResourceApi,
  updateResourceApi,
  deleteResourceApi,
} from "../apis/resources.api";

export default function useResources() {
  const { executeApi, loading, error } = useApp();

  const [resources, setResources] = useState([]);

  // =========================
  // FILTER STATES
  // =========================
  const [search, setSearch] = useState("");
  const [type, setType] = useState("");
  const [mode, setMode] = useState("");

  // =========================
  // FETCH
  // =========================
  const fetchResources = async () => {
    const res = await executeApi(() => getResourcesApi());

    setResources(res.data);
  };

  useEffect(() => {
    fetchResources();
  }, []);

  // =========================
  // CREATE
  // =========================
  const createResource = async (payload) => {
    const res = await executeApi(() => createResourceApi(payload));

    // optimistic update
    setResources((prev) => [...prev, res.data]);
  };

  // =========================
  // UPDATE
  // =========================
  const updateResource = async (id, payload) => {
    const res = await executeApi(() => updateResourceApi(id, payload));

    setResources((prev) => prev.map((r) => (r.id === id ? res.data : r)));
  };

  // =========================
  // DELETE
  // =========================
  const deleteResource = async (id) => {
    await executeApi(() => deleteResourceApi(id));

    setResources((prev) => prev.filter((r) => r.id !== id));
  };

  // =========================
  // FILTER LOGIC (UNCHANGED)
  // =========================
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

  // =========================
  // RETURN
  // =========================
  return {
    loading,
    error,

    // data
    resources,
    filteredResources,

    // filters
    search,
    setSearch,
    type,
    setType,
    mode,
    setMode,

    // actions
    fetchResources,
    createResource,
    updateResource,
    deleteResource,
  };
}
