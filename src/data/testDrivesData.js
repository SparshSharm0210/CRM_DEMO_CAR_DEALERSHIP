// 20+ Scheduled & Completed Test Drives in SUPREET MOTORS DealerOS
export const testDrivesData = [
  {
    id: "TD-801",
    customerName: "Rohan Kapoor",
    customerPhone: "+91 98711 33499",
    vehicleName: "Audi Q8 55 TFSI",
    registration: "UP 16 CZ 9999",
    date: "2026-07-28",
    timeSlot: "11:00 AM - 12:00 PM",
    locationType: "Showroom Visit",
    address: "SUPREET MOTORS, Vasant Vihar Flagship, New Delhi",
    salesperson: "Priya Malhotra",
    status: "Scheduled",
    licenseVerified: true,
    notes: "Client interested in sound system & air suspension response on Delhi-Gurgaon Expressway."
  },
  {
    id: "TD-802",
    customerName: "Vikramaditya Singhania",
    customerPhone: "+91 98101 44552",
    vehicleName: "Mercedes-Benz S-Class S 350d",
    registration: "DL 01 CS 7789",
    date: "2026-07-28",
    timeSlot: "03:00 PM - 04:30 PM",
    locationType: "Home Delivery Test Drive",
    address: "Villa 14, Vasant Vihar Diplomatic Enclave, New Delhi",
    salesperson: "Rajesh Oberoi",
    status: "Scheduled",
    licenseVerified: true,
    notes: "Chauffeur driven test drive requested along with family."
  },
  {
    id: "TD-803",
    customerName: "Pooja Varma",
    customerPhone: "+91 98188 77412",
    vehicleName: "Porsche Cayenne Coupe",
    registration: "HR 51 AL 5555",
    date: "2026-07-28",
    timeSlot: "05:00 PM - 06:00 PM",
    locationType: "Showroom Visit",
    address: "SUPREET MOTORS, Gurgaon Golf Course Rd Branch",
    salesperson: "Neha Kapoor",
    status: "Scheduled",
    licenseVerified: true,
    notes: "Requested Sport Chrono mode demonstration."
  },
  {
    id: "TD-804",
    customerName: "Ananya Sharma",
    customerPhone: "+91 98112 88710",
    vehicleName: "BMW 7 Series 730Ld",
    registration: "HR 26 DQ 1008",
    date: "2026-07-27",
    timeSlot: "11:00 AM - 12:00 PM",
    locationType: "Showroom Visit",
    address: "SUPREET MOTORS, Gurgaon Branch",
    salesperson: "Sameer Khurana",
    status: "Completed",
    licenseVerified: true,
    notes: "Client loved executive rear seating. Proceeded to Finance application."
  },
  {
    id: "TD-805",
    customerName: "Siddharth Goel",
    customerPhone: "+91 99990 12834",
    vehicleName: "Land Rover Defender 110",
    registration: "DL 03 CA 0001",
    date: "2026-07-29",
    timeSlot: "02:00 PM - 03:00 PM",
    locationType: "Home Delivery Test Drive",
    address: "Penthouse 9, DLF Aralias, Golf Course Rd, Gurgaon",
    salesperson: "Rajesh Oberoi",
    status: "Pending Confirmation",
    licenseVerified: false,
    notes: "Pending confirmation from client PA."
  }
];

// Generate dynamic test drives up to 20
const namesTD = ["Aman Varma", "Sunita Rao", "Gaurav Sen", "Ritu Jain", "Kabir Bedi", "Kavya Nair", "Tarun Gill", "Bhavna Mittal", "Rahul Bajaj", "Nikhil Kamath", "Deepak Chopra", "Kiran Mazumdar", "Falguni Nayar", "Ritesh Agarwal", "Vijay Shekhar"];
const carsTD = ["BMW M4 Competition", "Toyota Fortuner Legender", "Mahindra Thar LX", "Tata Safari Dark", "Mercedes-Benz GLE", "BMW X5 M", "Hyundai Alcazar", "Maruti Invicto", "Kia EV6", "Skoda Kodiaq", "Volkswagen Tiguan", "Volvo XC90", "Audi Q7", "Mercedes E-Class", "BMW 5 Series"];
const execTD = ["Rajesh Oberoi", "Priya Malhotra", "Sameer Khurana", "Neha Kapoor", "Vikram Rathore"];

for (let i = 6; i <= 22; i++) {
  const isCompleted = i % 3 === 0;
  testDrivesData.push({
    id: `TD-${800 + i}`,
    customerName: namesTD[(i - 6) % namesTD.length],
    customerPhone: `+91 98${100 + i} ${50000 + i * 7}`,
    vehicleName: carsTD[(i - 6) % carsTD.length],
    registration: `DL 0${(i % 9) + 1} AB ${1000 + i * 12}`,
    date: `2026-07-${25 + (i % 5)}`,
    timeSlot: i % 2 === 0 ? "10:30 AM - 11:30 AM" : "04:00 PM - 05:00 PM",
    locationType: i % 2 === 0 ? "Showroom Visit" : "Home Delivery Test Drive",
    address: i % 2 === 0 ? "SUPREET MOTORS Flagship Showroom, Vasant Vihar" : "Client Residence, Golf Course Road, Gurgaon",
    salesperson: execTD[i % execTD.length],
    status: isCompleted ? "Completed" : i % 5 === 0 ? "Cancelled" : "Scheduled",
    licenseVerified: true,
    notes: "Test drive logged in system with driver license copy attached."
  });
}
