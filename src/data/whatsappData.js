// WhatsApp Business Automation & Live Simulator Data for SUPREET MOTORS DealerOS
export const whatsappTemplates = [
  {
    id: "TPL-01",
    name: "Test Drive Confirmation",
    category: "Appointment Reminder",
    trigger: "Test Drive Scheduled",
    content: "Namaste {{customer_name}}, your Test Drive for {{vehicle_name}} with SUPREET MOTORS is confirmed for {{time_slot}} at {{location}}. Our Executive {{salesperson_name}} (+91 {{salesperson_phone}}) will meet you. Click here for Directions: https://maps.supreetmotors.in/vasantvihar"
  },
  {
    id: "TPL-02",
    name: "Document Request (Finance/RC)",
    category: "Document Request",
    trigger: "Lead Stage -> Finance",
    content: "Dear {{customer_name}}, thank you for choosing SUPREET MOTORS. To process your loan approval for {{vehicle_name}}, please upload your PAN Card, Aadhaar Card, & last 6 months Bank Statement here: {{upload_link}}"
  },
  {
    id: "TPL-03",
    name: "Insurance Expiry Alert",
    category: "Renewal Notice",
    trigger: "15 Days Before Expiry",
    content: "Greetings {{customer_name}}, your insurance for {{vehicle_name}} ({{registration}}) expires on {{expiry_date}}. Enjoy 50% NCB savings with SUPREET MOTORS HDFC ERGO Renewal. Click to review quote & pay in 1-click: {{payment_link}}"
  },
  {
    id: "TPL-04",
    name: "Delivery Congratulation & Review Request",
    category: "Post Sale",
    trigger: "Vehicle Delivered",
    content: "Congratulations {{customer_name}} on taking delivery of your stunning {{vehicle_name}}! 🚗✨ Welcome to the SUPREET MOTORS family. How was your experience with {{salesperson_name}}? Share your feedback: https://g.page/r/supreetmotors/review"
  }
];

export const whatsappChats = [
  {
    id: "CHAT-01",
    customerName: "Vikramaditya Singhania",
    phone: "+91 98101 44552",
    unread: 1,
    lastTime: "10:42 AM",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&q=80",
    messages: [
      { sender: "dealer", text: "Namaste Mr. Singhania, thank you for experiencing the Mercedes-Benz S 350d at your Vasant Vihar residence yesterday.", time: "Yesterday 05:30 PM" },
      { sender: "customer", text: "Hi Rajesh, the car is in great shape. Can you share the final breakdown including insurance and RTO charges?", time: "Yesterday 06:15 PM" },
      { sender: "dealer", text: "Absolutely sir! I have emailed the official quote sheet: ₹1.52 Cr all-inclusive with 1-Year Comprehensive Warranty.", time: "Yesterday 06:20 PM" },
      { sender: "customer", text: "Got it. If we finalize today, can delivery be arranged by Saturday morning?", time: "10:42 AM" }
    ]
  },
  {
    id: "CHAT-02",
    customerName: "Ananya Sharma",
    phone: "+91 98112 88710",
    unread: 0,
    lastTime: "Yesterday",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=200&q=80",
    messages: [
      { sender: "dealer", text: "Hello Ananya, HDFC Bank has pre-approved your loan of ₹75 Lakhs for the BMW 7 Series!", time: "Yesterday 11:30 AM" },
      { sender: "customer", text: "That is fantastic news Sameer! Please let me know what original documents are required at showroom.", time: "Yesterday 11:45 AM" }
    ]
  },
  {
    id: "CHAT-03",
    customerName: "Rohan Kapoor",
    phone: "+91 98711 33499",
    unread: 0,
    lastTime: "2 Days ago",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    messages: [
      { sender: "dealer", text: "Hi Rohan, your test drive slot for the Audi Q8 is confirmed for July 28th at 11:00 AM.", time: "2 Days ago 04:00 PM" },
      { sender: "customer", text: "Awesome! See you at the Vasant Vihar showroom.", time: "2 Days ago 04:12 PM" }
    ]
  }
];
