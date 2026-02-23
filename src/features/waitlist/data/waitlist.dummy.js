export const dummyWaitlistEntries = [
  {
    id: 1,
    resource: { id: 1 },
    startUtc: "2026-02-23T10:00:00Z",
    endUtc: "2026-02-23T11:00:00Z",
    user: { id: 1 },
    createdAtUtc: new Date().toISOString(),
  },
];

export const dummyOffers = [
  {
    id: 1,
    waitlistEntry: dummyWaitlistEntries[0],
    status: "OFFERED",
    offeredAtUtc: new Date().toISOString(),
    expiresAtUtc: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
    provisionalBooking: {
      id: 99,
      status: "PROVISIONAL",
    },
  },
];
