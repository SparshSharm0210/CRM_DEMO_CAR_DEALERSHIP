// 15+ Employees & Sales Executives Leaderboard for SUPREET MOTORS DealerOS
export const employeesData = [
  {
    id: "EMP-01",
    name: "Rajesh Oberoi",
    role: "Senior Sales Director",
    department: "Pre-Owned Luxury",
    phone: "+91 98100 11223",
    email: "rajesh.oberoi@supreetmotors.com",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=200&q=80",
    monthlyTarget: 45000000,
    monthlyAchieved: 58200000,
    carsSoldThisMonth: 5,
    conversionRate: 28.5,
    commissionEarned: 582000,
    activeLeads: 12,
    rating: 4.9,
    status: "Active",
    badge: "Top Producer Gold"
  },
  {
    id: "EMP-02",
    name: "Priya Malhotra",
    role: "Lead Sales Executive",
    department: "Pre-Owned Luxury",
    phone: "+91 98111 22334",
    email: "priya.m@supreetmotors.com",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    monthlyTarget: 35000000,
    monthlyAchieved: 41000000,
    carsSoldThisMonth: 4,
    conversionRate: 26.2,
    commissionEarned: 410000,
    activeLeads: 10,
    rating: 4.8,
    status: "Active",
    badge: "Top Closing Rate"
  },
  {
    id: "EMP-03",
    name: "Sameer Khurana",
    role: "Finance & Sales Manager",
    department: "Finance & Trade-in",
    phone: "+91 98711 33445",
    email: "sameer.k@supreetmotors.com",
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&q=80",
    monthlyTarget: 30000000,
    monthlyAchieved: 33500000,
    carsSoldThisMonth: 3,
    conversionRate: 24.0,
    commissionEarned: 335000,
    activeLeads: 8,
    rating: 4.7,
    status: "Active",
    badge: "Finance Master"
  },
  {
    id: "EMP-04",
    name: "Neha Kapoor",
    role: "Senior Sales Consultant",
    department: "Pre-Owned Luxury",
    phone: "+91 98188 44556",
    email: "neha.k@supreetmotors.com",
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&q=80",
    monthlyTarget: 30000000,
    monthlyAchieved: 29000000,
    carsSoldThisMonth: 3,
    conversionRate: 22.5,
    commissionEarned: 290000,
    activeLeads: 9,
    rating: 4.6,
    status: "Active",
    badge: "Customer Choice"
  },
  {
    id: "EMP-05",
    name: "Vikram Rathore",
    role: "Valuation & Exchange Head",
    department: "Vehicle Exchange",
    phone: "+91 99990 55667",
    email: "vikram.r@supreetmotors.com",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80",
    monthlyTarget: 25000000,
    monthlyAchieved: 28500000,
    carsSoldThisMonth: 4,
    conversionRate: 31.0,
    commissionEarned: 285000,
    activeLeads: 6,
    rating: 4.9,
    status: "Active",
    badge: "Inspection Specialist"
  }
];

// Add 10 additional staff members
const roles = ["Sales Executive", "Insurance Desk Officer", "Customer Relationship Mgr", "Digital Marketing Lead", "Showroom Manager"];
const extraNames = ["Aman Varma", "Shweta Tiwari", "Deepak Sharma", "Ritu Jain", "Kabir Bedi", "Kavya Nair", "Tarun Gill", "Bhavna Mittal", "Rahul Bajaj", "Nikhil Kamath"];

for (let i = 6; i <= 15; i++) {
  const name = extraNames[i - 6];
  employeesData.push({
    id: `EMP-${String(i).padStart(2, "0")}`,
    name: name,
    role: roles[(i - 6) % roles.length],
    department: i % 2 === 0 ? "Sales & CRM" : "Operations",
    phone: `+91 9810${i} 0011${i}`,
    email: `${name.toLowerCase().replace(" ", ".")}@supreetmotors.com`,
    avatar: `https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80`,
    monthlyTarget: 20000000,
    monthlyAchieved: 18000000 + i * 500000,
    carsSoldThisMonth: (i % 3) + 1,
    conversionRate: 20.0 + (i % 5),
    commissionEarned: 180000 + i * 5000,
    activeLeads: 5 + (i % 4),
    rating: 4.5 + (i % 4) * 0.1,
    status: "Active",
    badge: "Certified Dealer Professional"
  });
}
