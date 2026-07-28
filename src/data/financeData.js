// 25+ Finance & Loan Applications for SUPREET MOTORS DealerOS
export const financeData = [
  {
    id: "FIN-7001",
    customerName: "Ananya Sharma",
    phone: "+91 98112 88710",
    vehicle: "BMW 7 Series (2021)",
    loanAmount: 7500000,
    downPayment: 2450000,
    vehiclePrice: 9950000,
    bank: "HDFC Bank",
    interestRate: 8.75,
    tenureMonths: 60,
    emi: 154820,
    status: "Approved",
    cibilScore: 810,
    docStatus: "Verified",
    appliedDate: "2026-07-25",
    approvalDate: "2026-07-27",
    notes: "Pre-approved loan sanction letter issued. Disbursement pending RC transfer."
  },
  {
    id: "FIN-7002",
    customerName: "Vikramaditya Singhania",
    phone: "+91 98101 44552",
    vehicle: "Mercedes-Benz S-Class (2022)",
    loanAmount: 11000000,
    downPayment: 4200000,
    vehiclePrice: 15200000,
    bank: "ICICI Bank",
    interestRate: 8.90,
    tenureMonths: 48,
    emi: 273150,
    status: "In Review",
    cibilScore: 840,
    docStatus: "Under Verification",
    appliedDate: "2026-07-26",
    approvalDate: "-",
    notes: "ITR & 6-month bank statement submitted. Waiting for credit manager signoff."
  },
  {
    id: "FIN-7003",
    customerName: "Pooja Varma",
    phone: "+91 98188 77412",
    vehicle: "Porsche Cayenne Coupe (2021)",
    loanAmount: 10000000,
    downPayment: 5800000,
    vehiclePrice: 15800000,
    bank: "Axis Bank",
    interestRate: 9.10,
    tenureMonths: 60,
    emi: 208000,
    status: "Conditional Approval",
    cibilScore: 785,
    docStatus: "Pending GST Return",
    appliedDate: "2026-07-22",
    approvalDate: "2026-07-26",
    notes: "Requires latest Q1 GST filing document for final disbursement."
  },
  {
    id: "FIN-7004",
    customerName: "Harpreet Singh Ahluwalia",
    phone: "+91 98100 99112",
    vehicle: "Mercedes-Benz AMG G 63",
    loanAmount: 18000000,
    downPayment: 10000000,
    vehiclePrice: 28000000,
    bank: "SBI Auto Loan",
    interestRate: 8.50,
    tenureMonths: 84,
    emi: 285400,
    status: "Disbursed",
    cibilScore: 865,
    docStatus: "Verified",
    appliedDate: "2026-07-15",
    approvalDate: "2026-07-20",
    notes: "Loan disbursed to dealer account. Delivery scheduled."
  }
];

// Generate 22 additional loan cases
const banksList = ["HDFC Bank", "ICICI Bank", "SBI Auto Loan", "Axis Bank", "Kotak Mahindra Bank", "Bajaj Finserv"];
const finNames = ["Rohan Kapoor", "Siddharth Goel", "Gaurav Malhotra", "Nidhi Mittal", "Tarun Bhasin", "Meenakshi Sundaram", "Manish Saxena", "Ritu Chaudhary", "Karan Johar", "Shilpa Shetty", "Deepak Bansal", "Sunil Chawla", "Rhea Oberoi", "Aditya Birla", "Aakash Ambani", "Divya Dutta", "Varun Dhawan", "Suresh Raina", "Gautam Gambhir", "Ishita Dutta", "Amitabh Roy", "Kavita Sethi"];

for (let i = 5; i <= 26; i++) {
  const price = 2500000 + (i * 450000);
  const loan = Math.round(price * 0.7);
  const dp = price - loan;
  const rate = 8.5 + (i % 3) * 0.3;
  const tenure = i % 2 === 0 ? 60 : 48;
  const emiVal = Math.round(loan / tenure * 1.2);
  const statusOptions = ["Approved", "In Review", "Conditional Approval", "Disbursed", "Pending Docs"];

  financeData.push({
    id: `FIN-${7000 + i}`,
    customerName: finNames[i - 5],
    phone: `+91 98${100 + i} ${40000 + i * 13}`,
    vehicle: i % 2 === 0 ? "Toyota Fortuner Legender" : "BMW 5 Series",
    loanAmount: loan,
    downPayment: dp,
    vehiclePrice: price,
    bank: banksList[i % banksList.length],
    interestRate: Number(rate.toFixed(2)),
    tenureMonths: tenure,
    emi: emiVal,
    status: statusOptions[i % statusOptions.length],
    cibilScore: 750 + (i % 12) * 10,
    docStatus: "Verified",
    appliedDate: `2026-07-${10 + (i % 15)}`,
    approvalDate: `2026-07-${15 + (i % 12)}`,
    notes: "Finance application processed via DealerOS automated API gateway."
  });
}
