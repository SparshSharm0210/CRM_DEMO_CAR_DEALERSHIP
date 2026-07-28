// 15+ Vehicle Trade-in Exchange Appraisals in SUPREET MOTORS DealerOS
export const exchangeData = [
  {
    id: "EXC-3001",
    customerName: "Vikramaditya Singhania",
    customerPhone: "+91 98101 44552",
    existingCarBrand: "BMW",
    existingCarModel: "5 Series 520d",
    year: 2019,
    kmDriven: 42000,
    registration: "DL 01 CD 5544",
    overallCondition: "Grade A- (Pristine)",
    estimatedMarketValue: 3400000,
    offeredPrice: 3150000,
    exchangeBonus: 100000,
    netTradeInCredit: 3250000,
    newCarInterested: "Mercedes-Benz S-Class (VEH-001)",
    status: "Approved & Acquired",
    inspectionDate: "2026-07-22",
    evaluator: "Vikram Rathore",
    inspectionChecklist: {
      engineTransmission: 94,
      chassisStructure: 100,
      exteriorPaint: 88,
      interiorUpholstery: 95,
      tyresBrakes: 82,
      electricalsAC: 98
    },
    notes: "Client accepted trade-in price against S-Class purchase. RC transfer initiated."
  },
  {
    id: "EXC-3002",
    customerName: "Rohan Kapoor",
    customerPhone: "+91 98711 33499",
    existingCarBrand: "Audi",
    existingCarModel: "A4 35 TDI",
    year: 2018,
    kmDriven: 58000,
    registration: "HR 26 BY 9912",
    overallCondition: "Grade B (Good)",
    estimatedMarketValue: 1950000,
    offeredPrice: 1780000,
    exchangeBonus: 75000,
    netTradeInCredit: 1855000,
    newCarInterested: "Audi Q8 (VEH-003)",
    status: "Offer Sent",
    inspectionDate: "2026-07-26",
    evaluator: "Vikram Rathore",
    inspectionChecklist: {
      engineTransmission: 89,
      chassisStructure: 95,
      exteriorPaint: 82,
      interiorUpholstery: 85,
      tyresBrakes: 70,
      electricalsAC: 92
    },
    notes: "Offer of ₹18.55 Lakhs sent on WhatsApp. Waiting for customer response."
  },
  {
    id: "EXC-3003",
    customerName: "Pooja Varma",
    customerPhone: "+91 98188 77412",
    existingCarBrand: "Range Rover",
    existingCarModel: "Evoque Dynamic",
    year: 2020,
    kmDriven: 31000,
    registration: "UP 16 CA 1100",
    overallCondition: "Grade A (Excellent)",
    estimatedMarketValue: 3850000,
    offeredPrice: 3600000,
    exchangeBonus: 100000,
    netTradeInCredit: 3700000,
    newCarInterested: "Porsche Cayenne (VEH-005)",
    status: "Pending Inspection",
    inspectionDate: "2026-07-28 02:00 PM",
    evaluator: "Vikram Rathore",
    inspectionChecklist: {
      engineTransmission: 95,
      chassisStructure: 98,
      exteriorPaint: 92,
      interiorUpholstery: 96,
      tyresBrakes: 88,
      electricalsAC: 96
    },
    notes: "Home inspection scheduled at Noida Sec 44 residence."
  }
];

// Add 12 extra trade-in records
const exNames = ["Ananya Sharma", "Siddharth Goel", "Gaurav Malhotra", "Nidhi Mittal", "Tarun Bhasin", "Meenakshi Sundaram", "Manish Saxena", "Ritu Chaudhary", "Karan Johar", "Shilpa Shetty", "Deepak Bansal", "Sunil Chawla"];
const exCars = [
  { brand: "Mercedes-Benz", model: "C-Class C 220d", year: 2019, est: 2600000, offer: 2380000 },
  { brand: "BMW", model: "3 Series 320d M Sport", year: 2020, est: 3100000, offer: 2850000 },
  { brand: "Toyota", model: "Fortuner 4x2 AT", year: 2019, est: 2450000, offer: 2280000 },
  { brand: "Volkswagen", model: "Polo GT TSI", year: 2021, est: 850000, offer: 760000 },
  { brand: "Mahindra", model: "Scorpio-N Z8L", year: 2022, est: 1850000, offer: 1680000 },
  { brand: "Jaguar", model: "XF Portfolio", year: 2018, est: 2200000, offer: 1980000 }
];

for (let i = 4; i <= 15; i++) {
  const car = exCars[(i - 4) % exCars.length];
  const statusList = ["Approved & Acquired", "Offer Sent", "Valuation In Progress", "Pending Inspection"];
  exchangeData.push({
    id: `EXC-${3000 + i}`,
    customerName: exNames[i - 4],
    customerPhone: `+91 98${100 + i} ${33000 + i * 11}`,
    existingCarBrand: car.brand,
    existingCarModel: car.model,
    year: car.year,
    kmDriven: 25000 + i * 4000,
    registration: `DL 0${(i % 9) + 1} EX ${3000 + i * 22}`,
    overallCondition: "Grade A-",
    estimatedMarketValue: car.est,
    offeredPrice: car.offer,
    exchangeBonus: 50000,
    netTradeInCredit: car.offer + 50000,
    newCarInterested: i % 2 === 0 ? "BMW 7 Series" : "Toyota Fortuner Legender",
    status: statusList[i % statusList.length],
    inspectionDate: `2026-07-${20 + (i % 8)}`,
    evaluator: "Vikram Rathore",
    inspectionChecklist: {
      engineTransmission: 90 + (i % 6),
      chassisStructure: 95,
      exteriorPaint: 85 + (i % 10),
      interiorUpholstery: 90,
      tyresBrakes: 80,
      electricalsAC: 95
    },
    notes: "150-Point Digital Inspection Report generated in SUPREET MOTORS DealerOS."
  });
}
