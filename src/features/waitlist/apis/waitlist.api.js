import api from "../../../api/axios";
import { dummyWaitlistEntries, dummyOffers } from "../data/waitlist.dummy";

const USE_DUMMY = true;

// ========================
// JOIN WAITLIST
// ========================
export const joinWaitlistApi = (payload) => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: {
        id: Date.now(),
        ...payload,
      },
    });
  }

  return api.post("/waitlist", payload);
};

// ========================
// GET MY OFFERS
// ========================
export const getMyOffersApi = () => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: dummyOffers,
    });
  }

  return api.get("/waitlist/offers");
};

// ========================
// ACCEPT OFFER
// ========================
export const acceptOfferApi = (offerId) => {
  if (USE_DUMMY) {
    return Promise.resolve();
  }

  return api.post(`/waitlist/offers/${offerId}/accept`);
};

export const getMyWaitlistApi = () => {
  if (USE_DUMMY) {
    return Promise.resolve({
      data: dummyWaitlistEntries,
    });
  }

  return api.get("/waitlist/me");
};