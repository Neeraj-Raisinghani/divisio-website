// Sender identities for transactional email, centralized so the domain/addresses
// only need updating in one place. divisio.in isn't owned yet, so these ride on
// the neerajraisinghani.com subdomain (owned, already linked from this page) —
// needs SPF/DKIM authenticated in Brevo's sender domain settings before go-live.

export const ADMIN_NOTIFICATION_SENDER = {
  name: "Divisio by Neeraj Raisinghani",
  email: "contact@divisio.neerajraisinghani.com",
};

export const AUTO_REPLY_SENDER = {
  name: "Divisio by Neeraj Raisinghani",
  email: "reachout@divisio.neerajraisinghani.com",
};

export const TEAM_INBOX = process.env.TEAM_INBOX || "divisio@neerajraisinghani.com";
