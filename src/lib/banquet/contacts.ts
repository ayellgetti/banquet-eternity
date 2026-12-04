export type StaffContact = {
  category: string;
  /** Empty when only the line itself is known (e.g. a JioAirFiber number). */
  name: string;
  /** 10-digit mobile; empty when no number is on record. */
  phone: string;
};

export const STAFF_CONTACTS: readonly StaffContact[] = [
  { category: "Banquet", name: "Harshal", phone: "9821220992" },
  { category: "Banquet", name: "Saurabh", phone: "9920838188" },
  { category: "Banquet", name: "Akash", phone: "9920021073" },
  { category: "Banquet", name: "Pranita", phone: "9987654047" },
  { category: "Carpenter", name: "Baliram Maurya", phone: "9867627034" },
  { category: "Carpenter", name: "Rahul", phone: "7738340109" },
  { category: "Plywood", name: "Avinash", phone: "7021537063" },
  { category: "Plywood", name: "Charkop Market", phone: "" },
  { category: "AirCondition", name: "Zuber - Gujarat", phone: "9890972697" },
  { category: "AirCondition", name: "Vyas", phone: "7021547934" },
  { category: "AirCondition Work", name: "Malik Walim", phone: "8853212819" },
  { category: "Water Bottle", name: "Ramesh", phone: "7738606215" },
  { category: "JioAirFiber", name: "", phone: "9594757581" },
  { category: "JioAirFiber", name: "", phone: "7715837062" },
  { category: "Electrical Wire", name: "Shree Prakash - Yash", phone: "9869508875" },
  { category: "Electrical Wire", name: "Krishna Electrical", phone: "" },
  { category: "Electrician", name: "Maurya - Shiv", phone: "9029389857" },
  { category: "Electrician", name: "Ajay", phone: "7758054108" },
  { category: "Electrician", name: "Anand", phone: "9920648119" },
  { category: "Electrician", name: "Aman", phone: "9867117140" },
  { category: "Electrician", name: "Mangesh Desai", phone: "9082073307" },
  { category: "Plumber", name: "Pintu", phone: "7738209967" },
  { category: "Plumber", name: "Ketan", phone: "8976262993" },
  { category: "Plumber", name: "Pednekar", phone: "9619663569" },
  { category: "False Ceiling", name: "Riyaz", phone: "9004797621" },
  { category: "False Ceiling", name: "Maurya - POP Dinanath", phone: "9820862586" },
  { category: "False Ceiling", name: "Ahmed Raza", phone: "9172325011" },
  { category: "False Ceiling", name: "Salman", phone: "7400482047" },
  { category: "False Ceiling", name: "Santosh", phone: "9561521109" },
  { category: "Contractor", name: "Ali - Mohmmad Ref", phone: "9004860363" },
  { category: "Contractor", name: "Din - Dayal", phone: "8108544115" },
  { category: "Web", name: "Dheeraj", phone: "7977350351" },
  { category: "Web", name: "Dheeraj", phone: "8976817912" },
  { category: "Watchmen", name: "Morning - Ravi", phone: "7400322726" },
  { category: "Watchmen", name: "Afternoon - Mishra", phone: "9284779507" },
  { category: "Watchmen", name: "Night - Bipin", phone: "9372148052" },
  { category: "BOB", name: "Jayant", phone: "9820907219" },
  { category: "BOB", name: "Mahesh", phone: "9699946413" },
  { category: "Lift", name: "Sateesh", phone: "9029165493" },
  { category: "Lift", name: "Baba Goregoan", phone: "9619205799" },
  { category: "Lift", name: "Pramod", phone: "9867919558" },
  { category: "Lift", name: "Ram Chaurasiya", phone: "9930790432" },
  { category: "Contractor", name: "Sitaram Rathod", phone: "9892124338" },
  { category: "Decor", name: "HK Event", phone: "9152969585" },
  { category: "Decor", name: "Viraj", phone: "8949698062" },
  { category: "Ice Cream", name: "Jagdish", phone: "8949698062" },
  { category: "Ice Cream", name: "Narayan", phone: "8949698062" },
];

/** Contacts grouped by category, in first-appearance order. */
export function contactGroups(
  contacts: readonly StaffContact[],
): { category: string; contacts: StaffContact[] }[] {
  const groups = new Map<string, StaffContact[]>();
  for (const contact of contacts) {
    groups.set(contact.category, [...(groups.get(contact.category) ?? []), contact]);
  }
  return [...groups].map(([category, items]) => ({ category, contacts: items }));
}
