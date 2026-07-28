// Marketing Campaigns Analytics for SUPREET MOTORS DealerOS
export const marketingData = {
  summary: {
    totalSpend: 850000,
    totalLeadsGenerated: 342,
    totalSalesClosed: 28,
    totalRevenueGenerated: 88500000,
    overallROI: 104.12, // 104x return on marketing spend
    costPerLead: 2485,
    costPerAcquisition: 30357
  },
  campaigns: [
    {
      id: "CMP-01",
      name: "Delhi NCR Luxury Sedan Showcase",
      channel: "Instagram Ads",
      spend: 250000,
      leads: 112,
      testDrives: 28,
      dealsClosed: 9,
      revenue: 34500000,
      roi: "138x",
      status: "Active"
    },
    {
      id: "CMP-02",
      name: "Gurgaon Golf Course Road SUV Blast",
      channel: "Facebook Ads",
      spend: 180000,
      leads: 85,
      testDrives: 22,
      dealsClosed: 7,
      revenue: 24800000,
      roi: "137x",
      status: "Active"
    },
    {
      id: "CMP-03",
      name: "Pre-Owned BMW & Merc Search Intent",
      channel: "Google Ads",
      spend: 220000,
      leads: 68,
      testDrives: 18,
      dealsClosed: 6,
      revenue: 19200000,
      roi: "87x",
      status: "Active"
    },
    {
      id: "CMP-04",
      name: "CarWale & CarDekho Premium Listing",
      channel: "CarWale",
      spend: 120000,
      leads: 52,
      testDrives: 14,
      dealsClosed: 4,
      revenue: 10000000,
      roi: "83x",
      status: "Active"
    },
    {
      id: "CMP-05",
      name: "WhatsApp VIP Catalogue Broadcast",
      channel: "WhatsApp Direct",
      spend: 80000,
      leads: 25,
      testDrives: 9,
      dealsClosed: 2,
      revenue: 5000000,
      roi: "62x",
      status: "Completed"
    }
  ],
  leadSourcesBreakdown: [
    { source: "Instagram Ads", count: 112, percentage: 32.7, conversion: 8.0 },
    { source: "Facebook Ads", count: 85, percentage: 24.8, conversion: 8.2 },
    { source: "Google Ads", count: 68, percentage: 19.8, conversion: 8.8 },
    { source: "CarWale / CarDekho", count: 52, percentage: 15.2, conversion: 7.7 },
    { source: "WhatsApp Broadcast", count: 25, percentage: 7.3, conversion: 8.0 }
  ]
};
