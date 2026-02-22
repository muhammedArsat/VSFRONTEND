export const toUtcISOString = (date) => {
  return new Date(date).toISOString();
};

export const formatUtcToIST = (utc) => {
  return new Date(utc).toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
  });
};
