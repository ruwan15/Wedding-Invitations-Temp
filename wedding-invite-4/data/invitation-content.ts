export type InvitationContent = {
  couple: {
    bride: string;
    groom: string;
  };
  event: {
    isoDate: string;
    displayDate: string;
    time: string;
    venue: string;
    dressCode: string;
  };
  story: {
    title: string;
    description: string;
  };
  gallery: string[];
  rsvp: {
    phone: string;
    email: string;
    note: string;
  };
};

export const invitationContent: InvitationContent = {
  couple: {
    bride: "Dinuka",
    groom: "Supuni",
  },
  event: {
    isoDate: "2026-05-07T09:00:00",
    displayDate: "07 May 2026",
    time: "9:00 AM",
    venue: "Seven Say Banquet Hall, Magalegoda, Veyangoda",
    dressCode: "Formal",
  },
  story: {
    title: "A promise of forever",
    description:
      "We are delighted to celebrate the beginning of our new chapter with our family and friends. Your blessings, love, and presence will make our wedding day truly unforgettable.",
  },
  gallery: [
    "https://images.unsplash.com/photo-1519741497674-611481863552",
    "https://images.unsplash.com/photo-1522673607200-164d1b6ce486",
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc",
  ],
  rsvp: {
    phone: "+94 77 123 4567",
    email: "hello@weddinginvite.com",
    note: "Please confirm your presence before the wedding date. We look forward to celebrating with you.",
  },
};