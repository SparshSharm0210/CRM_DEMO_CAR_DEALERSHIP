// Tasks & Action Items for SUPREET MOTORS DealerOS
export const tasksData = [
  {
    id: "TSK-101",
    title: "Follow up with Vikramaditya Singhania for S-Class final token",
    assignee: "Rajesh Oberoi",
    priority: "Urgent",
    dueDate: "2026-07-28 11:30 AM",
    category: "Lead Follow-up",
    status: "In Progress",
    relatedLead: "LEAD-1001",
    checklist: [
      { text: "Confirm warranty add-on coverage", done: true },
      { text: "Send bank RTGS details for ₹10 Lakh token", done: false },
      { text: "Schedule delivery date for Saturday", done: false }
    ]
  },
  {
    id: "TSK-102",
    title: "Verify HDFC Bank Loan Sanction Letter for Ananya Sharma",
    assignee: "Sameer Khurana",
    priority: "High",
    dueDate: "2026-07-28 02:00 PM",
    category: "Finance Verification",
    status: "To Do",
    relatedLead: "LEAD-1002",
    checklist: [
      { text: "Cross check Form 16 and salary slips", done: true },
      { text: "Obtain digital NOC from HDFC credit manager", done: false }
    ]
  },
  {
    id: "TSK-103",
    title: "Prepare Porsche Cayenne for Vasant Vihar VIP Showroom Display",
    assignee: "Vikram Rathore",
    priority: "Normal",
    dueDate: "2026-07-28 05:00 PM",
    category: "Inventory Prep",
    status: "In Progress",
    relatedLead: "VEH-005",
    checklist: [
      { text: "Complete exterior ceramic touchup", done: true },
      { text: "Sanitize leather seats & detail dashboard", done: true },
      { text: "Ensure battery trickler charging is active", done: false }
    ]
  },
  {
    id: "TSK-104",
    title: "Send WhatsApp insurance renewal alert to Dr. Alok Verma",
    assignee: "Priya Malhotra",
    priority: "High",
    dueDate: "2026-07-28 10:00 AM",
    category: "Insurance Renewal",
    status: "Completed",
    relatedLead: "INS-9001",
    checklist: [
      { text: "Generate HDFC ERGO 50% NCB renewal quote", done: true },
      { text: "Send 1-click WhatsApp payment link", done: true }
    ]
  },
  {
    id: "TSK-105",
    title: "150-Point Digital Inspection of Range Rover Evoque Trade-in",
    assignee: "Vikram Rathore",
    priority: "High",
    dueDate: "2026-07-28 03:00 PM",
    category: "Vehicle Exchange",
    status: "To Do",
    relatedLead: "EXC-3003",
    checklist: [
      { text: "OBD Scanner Diagnostics", done: false },
      { text: "Paint Depth Gauge check", done: false },
      { text: "Chassis alignment check", done: false }
    ]
  }
];

// Add 15 extra tasks
const taskTitles = [
  "RTO RC Transfer filing for Mercedes-Benz G63 AMG",
  "Quarterly GST & Invoicing Audit with Dealer Chartered Accountant",
  "Call Olx Autos lead list for Toyota Fortuner inquiries",
  "Instagram Luxury Cars Campaign ROI review with Marketing Lead",
  "Schedule Home Delivery Test Drive of Land Rover Defender",
  "Submit ICICI Bank Loan Disbursement Docs for BMW M4",
  "Update Inventory Pricing on CarWale & CarDekho API sync",
  "Audit Demo Car Mileage & Fuel logs for Vasant Vihar Branch",
  "Send Delivery Congratulation Kit to Harpreet Singh Ahluwalia",
  "Re-evaluate slow-moving inventory older than 60 days"
];

for (let i = 6; i <= 15; i++) {
  tasksData.push({
    id: `TSK-${100 + i}`,
    title: taskTitles[(i - 6) % taskTitles.length],
    assignee: i % 2 === 0 ? "Rajesh Oberoi" : "Priya Malhotra",
    priority: i % 3 === 0 ? "Urgent" : i % 3 === 1 ? "High" : "Normal",
    dueDate: `2026-07-${28 + (i % 3)} 04:00 PM`,
    category: "Dealership Operations",
    status: i % 4 === 0 ? "Completed" : i % 4 === 1 ? "In Progress" : "To Do",
    relatedLead: `LEAD-100${i}`,
    checklist: [
      { text: "Task item 1 verified", done: true },
      { text: "Task item 2 pending review", done: false }
    ]
  });
}
