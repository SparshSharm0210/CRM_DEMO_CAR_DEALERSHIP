// INR Currency & Data Formatter Utilities for SUPREET MOTORS DealerOS

export const formatINR = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return "₹0";
  
  if (amount >= 10000000) {
    const cr = amount / 10000000;
    return `₹${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2)} Cr`;
  } else if (amount >= 100000) {
    const lakh = amount / 100000;
    return `₹${lakh % 1 === 0 ? lakh.toFixed(0) : lakh.toFixed(2)} Lakh`;
  } else {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0
    }).format(amount);
  }
};

export const formatFullINR = (amount) => {
  if (amount === undefined || amount === null || isNaN(amount)) return "₹0";
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
};

export const calculateEMI = (principal, annualInterestRate, tenureMonths) => {
  if (!principal || !annualInterestRate || !tenureMonths) return 0;
  const monthlyRate = annualInterestRate / 12 / 100;
  const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, tenureMonths)) / (Math.pow(1 + monthlyRate, tenureMonths) - 1);
  return Math.round(emi);
};

export const getStatusBadgeStyle = (status) => {
  switch (status?.toLowerCase()) {
    case "available":
    case "approved":
    case "disbursed":
    case "completed":
    case "active":
    case "verified":
    case "sold":
      return "bg-emerald-500/10 text-emerald-400 border-emerald-500/30";
    case "reserved":
    case "in review":
    case "in progress":
    case "interested":
    case "negotiation":
    case "conditional approval":
      return "bg-amber-500/10 text-amber-400 border-amber-500/30";
    case "under inspection":
    case "pending":
    case "test drive":
    case "finance":
    case "scheduled":
      return "bg-cyan-500/10 text-cyan-400 border-cyan-500/30";
    case "urgent":
    case "expiring soon":
    case "lost":
    case "service due":
    case "cancelled":
      return "bg-rose-500/10 text-rose-400 border-rose-500/30";
    case "new":
    case "contacted":
      return "bg-purple-500/10 text-purple-400 border-purple-500/30";
    default:
      return "bg-gray-500/10 text-gray-400 border-gray-500/30";
  }
};
