// 15+ Insurance Cases for SUPREET MOTORS DealerOS
export const insuranceData = [
  {
    id: "INS-9001",
    customerName: "Dr. Alok Verma",
    vehicleName: "Mercedes-Benz S-Class",
    registration: "DL 01 CS 7789",
    provider: "HDFC ERGO",
    policyNumber: "HE-DL-9988123",
    idvValue: 13500000,
    premiumAmount: 185000,
    expiryDate: "2026-08-10",
    renewalStatus: "Expiring Soon",
    claimStatus: "No Claims",
    ncbDiscount: "50% NCB",
    autoAlertSent: true,
    type: "Comprehensive zero-dep with Engine Protect & Return to Invoice"
  },
  {
    id: "INS-9002",
    customerName: "Karan Oberoi",
    vehicleName: "BMW M4 Competition",
    registration: "DL 01 MC 0004",
    provider: "ICICI Lombard",
    policyNumber: "IL-HR-441290",
    idvValue: 12500000,
    premiumAmount: 162000,
    expiryDate: "2026-08-04",
    renewalStatus: "Renewal Quote Sent",
    claimStatus: "No Claims",
    ncbDiscount: "45% NCB",
    autoAlertSent: true,
    type: "Zero Depreciation + Key Lock Cover"
  },
  {
    id: "INS-9003",
    customerName: "Ananya Sharma",
    vehicleName: "BMW 7 Series",
    registration: "HR 26 DQ 1008",
    provider: "Tata AIG",
    policyNumber: "TA-HR-881200",
    idvValue: 8800000,
    premiumAmount: 112000,
    expiryDate: "2026-09-18",
    renewalStatus: "Active",
    claimStatus: "No Claims",
    ncbDiscount: "35% NCB",
    autoAlertSent: false,
    type: "Bumper to Bumper Comprehensive"
  },
  {
    id: "INS-9004",
    customerName: "Harpreet Singh Ahluwalia",
    vehicleName: "Mercedes-Benz AMG G 63",
    registration: "HR 26 G 6363",
    provider: "Bajaj Allianz",
    policyNumber: "BA-G63-0091",
    idvValue: 24500000,
    premiumAmount: 310000,
    expiryDate: "2027-07-28",
    renewalStatus: "Active",
    claimStatus: "No Claims",
    ncbDiscount: "50% NCB",
    autoAlertSent: false,
    type: "Super Luxury Full Cover + Track Day Rider"
  }
];

// Add 12 extra insurance cases
const insNames = ["Pooja Varma", "Vikramaditya Singhania", "Rohan Kapoor", "Siddharth Goel", "Gaurav Malhotra", "Nidhi Mittal", "Tarun Bhasin", "Meenakshi Sundaram", "Manish Saxena", "Ritu Chaudhary", "Karan Johar", "Shilpa Shetty"];
const insProviders = ["HDFC ERGO", "ICICI Lombard", "Tata AIG", "Bajaj Allianz", "Reliance General", "IFFCO Tokio"];

for (let i = 5; i <= 16; i++) {
  const isExpiring = i % 3 === 0;
  insuranceData.push({
    id: `INS-${9000 + i}`,
    customerName: insNames[i - 5],
    vehicleName: i % 2 === 0 ? "Toyota Fortuner Legender" : "Audi Q8",
    registration: `DL 0${(i % 9) + 1} AB ${2000 + i * 15}`,
    provider: insProviders[i % insProviders.length],
    policyNumber: `POL-${7700 + i}`,
    idvValue: 2500000 + (i * 600000),
    premiumAmount: 45000 + (i * 7500),
    expiryDate: isExpiring ? `2026-08-0${(i % 9) + 1}` : `2027-03-${10 + i}`,
    renewalStatus: isExpiring ? "Expiring Soon" : "Active",
    claimStatus: i % 7 === 0 ? "Claim Processed (Windshield)" : "No Claims",
    ncbDiscount: `${20 + (i % 4) * 10}% NCB`,
    autoAlertSent: isExpiring,
    type: "Zero Depreciation Comprehensive"
  });
}
