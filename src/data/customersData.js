// 50+ Complete Customer Profiles in SUPREET MOTORS DealerOS
export const customersData = [
  {
    id: "CUST-5001",
    name: "Dr. Alok Verma",
    phone: "+91 98110 55432",
    email: "dr.alok.verma@maxhealthcare.in",
    photo: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=200&q=80",
    city: "Vasant Vihar, New Delhi",
    panNumber: "ABCDE1234F",
    aadhaarNumber: "8899 7766 1122",
    occupation: "Senior Cardiologist",
    company: "Max Super Speciality Hospital",
    totalPurchases: 2,
    lifetimeValue: 24500000,
    purchasedVehicles: [
      { id: "VEH-001", brand: "Mercedes-Benz", model: "S-Class", year: 2022, price: 15200000, date: "2026-05-12" },
      { id: "VEH-011", brand: "Mercedes-Benz", model: "GLE 450", year: 2021, price: 9300000, date: "2024-11-20" }
    ],
    financeHistory: { bank: "HDFC Bank", loanAmount: 10000000, status: "Active EMI", emi: 198500 },
    insurance: { provider: "HDFC ERGO", policyNo: "HE-DL-9988123", expiryDate: "2027-05-11", premium: 185000 },
    serviceRecord: [
      { date: "2026-06-15", type: "Ceramic Coating Refresh & Inspection", status: "Completed" }
    ],
    documents: ["RC Transfer", "PAN Card", "Aadhaar Card", "HDFC Loan NOC"],
    notes: "VIP Client. Prefers morning appointments. Always buys top-trim AMG/Mercedes."
  },
  {
    id: "CUST-5002",
    name: "Karan Oberoi",
    phone: "+91 98711 00921",
    email: "karan@oberoihotels.com",
    photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    city: "Golf Course Rd, Gurgaon",
    panNumber: "FGHIJ5678K",
    aadhaarNumber: "1122 3344 5566",
    occupation: "Managing Director",
    company: "Oberoi Hospitality Group",
    totalPurchases: 1,
    lifetimeValue: 14200000,
    purchasedVehicles: [
      { id: "VEH-007", brand: "BMW", model: "M4 Competition", year: 2022, price: 14200000, date: "2026-04-02" }
    ],
    financeHistory: { bank: "ICICI Bank", loanAmount: 8000000, status: "Active EMI", emi: 165000 },
    insurance: { provider: "ICICI Lombard", policyNo: "IL-HR-441290", expiryDate: "2027-04-01", premium: 142000 },
    serviceRecord: [],
    documents: ["RC Transfer", "PAN Card", "Aadhaar Card"],
    notes: "Loves track days. Inquired about upcoming Porsche 911 trade-ins."
  }
];

// Generate dynamic customers up to 52
const cNames = ["Ramesh Gupta", "Sanjay Kapoor", "Aarti Sangwan", "Devendra Fadnavis", "Hardik Pandya", "Jasprit Bumrah", "Kritika Kamra", "Radhika Merchant", "Anant Ambani", "Viren Merchant"];
for (let i = 3; i <= 52; i++) {
  const name = `${cNames[(i - 3) % cNames.length]} ${i > 15 ? "Esq." : ""}`;
  const totalP = (i % 3) + 1;
  const ltv = 3500000 + (i * 850000);
  customersData.push({
    id: `CUST-${5000 + i}`,
    name: name,
    phone: `+91 98${110 + i} ${22000 + i * 9}`,
    email: `${name.toLowerCase().replace(/[^a-z]/g, "")}@domain.in`,
    photo: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=200&q=80",
    city: i % 2 === 0 ? "Greater Kailash, New Delhi" : "DLF Phase 2, Gurgaon",
    panNumber: `PANIN${1000 + i}X`,
    aadhaarNumber: `4455 6677 ${1000 + i}`,
    occupation: i % 2 === 0 ? "Business Owner" : "Corporate Executive",
    company: "Private Enterprise",
    totalPurchases: totalP,
    lifetimeValue: ltv,
    purchasedVehicles: [
      { id: `VEH-${String((i % 20) + 1).padStart(3, "0")}`, brand: i % 2 === 0 ? "BMW" : "Audi", model: "Luxury Series", year: 2021 + (i % 3), price: ltv / totalP, date: "2025-08-14" }
    ],
    financeHistory: { bank: i % 2 === 0 ? "HDFC Bank" : "SBI Auto Loan", loanAmount: ltv * 0.6, status: "Active EMI", emi: Math.round((ltv * 0.6) / 48) },
    insurance: { provider: "Tata AIG", policyNo: `TAIG-${8000 + i}`, expiryDate: "2027-02-15", premium: 65000 + (i * 1200) },
    serviceRecord: [],
    documents: ["RC Transfer", "PAN Card", "Aadhaar Card", "Invoice"],
    notes: "Valued customer registered in Delhi NCR CRM."
  });
}
