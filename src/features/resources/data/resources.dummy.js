export const dummyResources = [
  {
    id: 1,
    type: "ROOM",
    department: {
      id: 1,
      name: "Engineering",
    },
    floor: {
      id: 1,
      name: "Floor 1",
    },
    metadata: JSON.stringify({
      capacity: 8,
      features: ["TV", "Whiteboard"],
    }),
    mode: "HOT_DESK",
  },
  {
    id: 2,
    type: "DESK",
    department: {
      id: 2,
      name: "HR",
    },
    floor: {
      id: 2,
      name: "Floor 2",
    },
    metadata: JSON.stringify({
      nearWindow: true,
    }),
    mode: "ASSIGNED",
  },
  {
    id: 3,
    type: "PARKING",
    department: {
      id: 1,
      name: "Engineering",
    },
    floor: {
      id: 0,
      name: "Basement",
    },
    metadata: JSON.stringify({
      covered: true,
    }),
    mode: "HOT_DESK",
  },
];
