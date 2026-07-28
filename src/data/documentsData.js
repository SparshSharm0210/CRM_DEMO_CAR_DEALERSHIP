// Documents Vault for SUPREET MOTORS DealerOS
export const documentsData = [
  {
    id: "DOC-2001",
    name: "Registration Certificate (RC Smartcard) - Mercedes S-Class",
    category: "RC Document",
    customerName: "Vikramaditya Singhania",
    vehicleReg: "DL 01 CS 7789",
    fileSize: "2.4 MB",
    fileType: "PDF",
    uploadDate: "2026-07-21",
    status: "Verified",
    url: "#"
  },
  {
    id: "DOC-2002",
    name: "PAN Card - Vikramaditya Singhania",
    category: "PAN Card",
    customerName: "Vikramaditya Singhania",
    vehicleReg: "DL 01 CS 7789",
    fileSize: "1.1 MB",
    fileType: "JPG",
    uploadDate: "2026-07-21",
    status: "Verified",
    url: "#"
  },
  {
    id: "DOC-2003",
    name: "Aadhaar Card (Address Proof) - Ananya Sharma",
    category: "Aadhaar Card",
    customerName: "Ananya Sharma",
    vehicleReg: "HR 26 DQ 1008",
    fileSize: "1.8 MB",
    fileType: "PDF",
    uploadDate: "2026-07-25",
    status: "Verified",
    url: "#"
  },
  {
    id: "DOC-2004",
    name: "HDFC Bank Loan Sanction Letter - ₹75 Lakh",
    category: "Loan Document",
    customerName: "Ananya Sharma",
    vehicleReg: "HR 26 DQ 1008",
    fileSize: "3.2 MB",
    fileType: "PDF",
    uploadDate: "2026-07-27",
    status: "Verified",
    url: "#"
  },
  {
    id: "DOC-2005",
    name: "HDFC ERGO Zero-Dep Policy Copy - S-Class",
    category: "Insurance Policy",
    customerName: "Dr. Alok Verma",
    vehicleReg: "DL 01 CS 7789",
    fileSize: "4.1 MB",
    fileType: "PDF",
    uploadDate: "2026-07-10",
    status: "Verified",
    url: "#"
  },
  {
    id: "DOC-2006",
    name: "GST Sale Invoice #SM-DEL-2026-091",
    category: "Tax Invoice",
    customerName: "Harpreet Singh Ahluwalia",
    vehicleReg: "HR 26 G 6363",
    fileSize: "1.9 MB",
    fileType: "PDF",
    uploadDate: "2026-07-27",
    status: "Verified",
    url: "#"
  },
  {
    id: "DOC-2007",
    name: "Form 29 & 30 RTO Ownership Transfer Notice",
    category: "RTO Transfer Form",
    customerName: "Karan Oberoi",
    vehicleReg: "DL 01 MC 0004",
    fileSize: "1.5 MB",
    fileType: "PDF",
    uploadDate: "2026-07-26",
    status: "Pending Signature",
    url: "#"
  },
  {
    id: "DOC-2008",
    name: "150-Point Digital Inspection Certificate - Defender 110",
    category: "Service & Inspection",
    customerName: "Siddharth Goel",
    vehicleReg: "DL 03 CA 0001",
    fileSize: "5.6 MB",
    fileType: "PDF",
    uploadDate: "2026-07-22",
    status: "Verified",
    url: "#"
  }
];

// Add 12 extra documents
const docCategories = ["RC Document", "PAN Card", "Aadhaar Card", "Loan Document", "Insurance Policy", "Tax Invoice"];
for (let i = 9; i <= 20; i++) {
  documentsData.push({
    id: `DOC-${2000 + i}`,
    name: `${docCategories[i % docCategories.length]} - Record #${1000 + i}`,
    category: docCategories[i % docCategories.length],
    customerName: i % 2 === 0 ? "Pooja Varma" : "Rohan Kapoor",
    vehicleReg: `DL 0${(i % 9) + 1} AB ${4000 + i}`,
    fileSize: `${1.2 + (i % 4)} MB`,
    fileType: "PDF",
    uploadDate: `2026-07-${15 + (i % 12)}`,
    status: "Verified",
    url: "#"
  });
}
