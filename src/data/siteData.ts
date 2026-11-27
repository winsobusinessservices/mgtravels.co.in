export const companyInfo = {
  name: "MG Travels",
  legalName: "MG Travels Fleet Management Pvt Ltd",
  tagline: "India's Trusted Corporate Transportation Partner",
  phone: "+91 99000 00000",
  altPhone: "+91 98450 12345",
  email: "info@mgtravels.co.in",
  supportEmail: "support@mgtravels.co.in",
  bookingEmail: "bookings@mgtravels.co.in",
  whatsapp: "919900000000",
  address: "MG Travels Fleet Management Pvt Ltd, Corporate Hub, Electronic City Phase 1, Bangalore, Karnataka - 560100",
  panIndiaPresence: "20+ Cities across India",
  experienceYears: 15,
  corporateClients: "1000+",
  vehiclesCount: "4000+",
  dailyTrips: "50,000+",
  onTimeRate: "99.4%",
};

export const navLinks = [
  { name: "Home", href: "#hero" },
  { name: "About", href: "#about" },
  { name: "Services", href: "#services" },
  { name: "Fleet", href: "#fleet" },
  { name: "Technology", href: "#technology" },
  { name: "Safety", href: "#safety" },
  { name: "Clients", href: "#clients" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

export const heroStats = [
  { label: "Vehicles in Fleet", value: "4,000+", icon: "Car" },
  { label: "Corporate Clients", value: "1,000+", icon: "Building2" },
  { label: "Cities Pan-India", value: "20+", icon: "MapPin" },
  { label: "Daily Safe Trips", value: "50,000+", icon: "ShieldCheck" },
];

export const services = [
  {
    id: "employee-transport",
    title: "Employee Transport Services (ETS)",
    description: "End-to-end dedicated pick-and-drop solutions for corporate workforces with roster management, automated dispatch, and live monitoring.",
    icon: "Users",
    features: ["Roster-based automated routing", "Panic button & SOS integration", "Female employee escort compliance", "Real-time delay notifications"],
  },
  {
    id: "corporate-car-rental",
    title: "Corporate Car Rental",
    description: "Flexible spot rental and monthly dedicated chauffeur-driven car rentals for executive leadership and visiting delegations.",
    icon: "Car",
    features: ["Pristine luxury sedans & premium SUVs", "English-speaking trained chauffeurs", "Flexible billing & GST invoices", "Available 24/7 across 20+ cities"],
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers & Spot Rentals",
    description: "Punctual, stress-free airport pickup and drop services with flight tracking and terminal meet-and-greet.",
    icon: "Plane",
    features: ["Flight delay tracking", "Name-board greeting at arrival", "Zero surge pricing", "Instant booking confirmation"],
  },
  {
    id: "events-delegations",
    title: "Events & VIP Delegations",
    description: "Comprehensive mobility planning and large-scale vehicle deployment for corporate conferences, summits, and VIP visits.",
    icon: "Calendar",
    features: ["Dedicated on-ground coordinator", "Uniform fleet branding", "Custom itineraries & standby vehicles", "VIP protocol compliance"],
  },
  {
    id: "pan-india-coaches",
    title: "Luxury Coaches & Shuttles",
    description: "Modern AC buses and Tempo Travellers for inter-campus employee transit, plant commute, and company offsites.",
    icon: "Bus",
    features: ["12 to 50 seater configurations", "High-back reclining pushback seats", "GPS and dual speed governors", "Experienced long-haul captains"],
  },
  {
    id: "ev-fleet",
    title: "Green Mobility & EV Fleet",
    description: "Eco-friendly zero-emission electric vehicle options aiding corporate ESG goals and reducing carbon footprints.",
    icon: "Zap",
    features: ["100% Electric Sedans & SUVs", "Dedicated fast-charging infrastructure", "ESG carbon credit reporting", "Zero tailpipe emissions"],
  },
];

export const fleetCategories = [
  {
    id: "sedans",
    name: "Executive Sedans",
    capacity: "4 Passengers + Chauffeur",
    luggage: "2-3 Bags",
    description: "Ideal for daily corporate managers, city commutes, and airport transfers.",
    models: ["Maruti Suzuki Dzire", "Honda City", "Hyundai Verna", "Toyota Camry Hybrid"],
    tag: "Most Popular",
    image: "/assets/images-1_1782473562596-DaAypRqT.jpeg",
  },
  {
    id: "suvs",
    name: "Premium & Luxury SUVs",
    capacity: "6-7 Passengers + Chauffeur",
    luggage: "4 Bags",
    description: "Preferred for senior leadership, executive delegations, and site visits.",
    models: ["Toyota Innova Crysta", "Toyota Innova Hycross", "Toyota Fortuner", "MG Gloster"],
    tag: "Executive Class",
    image: "/assets/images-2_1782473562596-B_3-sFpB.jpeg",
  },
  {
    id: "tempos",
    name: "Tempo Travellers & Mini Vans",
    capacity: "12 - 26 Passengers",
    luggage: "Ample Luggage Bay",
    description: "Perfect for mid-sized project teams, offsite shuttles, and airport groups.",
    models: ["Force Urbania Luxury", "Force Tempo Traveller AC", "Force Traveller 3350"],
    tag: "Team Travel",
    image: "/assets/images-4_1782473562595-CykvqH2q.jpeg",
  },
  {
    id: "coaches",
    name: "Luxury Coaches & Buses",
    capacity: "35 - 53 Passengers",
    luggage: "Under-Floor Luggage",
    description: "High-capacity employee campus transit and major corporate event transfers.",
    models: ["BharatBenz AC Luxury", "Volvo B8R / B11R", "Tata Marcopolo"],
    tag: "Mass Transit",
    image: "/assets/images-5_1782473562595-Cea0MdgX.jpeg",
  },
];

export const safetyFeatures = [
  {
    title: "24/7 Command Center",
    desc: "Centralized NOC monitoring every vehicle in real time with geo-fencing, route-deviation alerts, and SOS escalations.",
    icon: "ShieldAlert",
  },
  {
    title: "100% Verified Chauffeurs",
    desc: "Rigorous police background verification, drug screening, defensive driving certifications, and soft-skill training.",
    icon: "UserCheck",
  },
  {
    title: "Smart Panic & SOS System",
    desc: "Hardware SOS panic buttons in all vehicles linked directly to our rapid response team and local emergency authorities.",
    icon: "Radio",
  },
  {
    title: "Safe Drop for Women Employees",
    desc: "Strict protocol for female employees: mandatory escort guards for late-night/early-morning trips with driver OTP confirmation.",
    icon: "Lock",
  },
  {
    title: "Speed Governors & Telematics",
    desc: "Factory-fitted speed governors capped at 80 km/h, harsh acceleration detectors, and AI-enabled fatigue sensors.",
    icon: "Gauge",
  },
  {
    title: "Preventive Fleet Maintenance",
    desc: "Routine multi-point mechanical audits, daily sanitized interiors, and full statutory compliance insurance on every cab.",
    icon: "Wrench",
  },
];

export const locations = [
  { city: "Bangalore (HQ)", state: "Karnataka", count: "1,800+ Vehicles" },
  { city: "Hyderabad", state: "Telangana", count: "700+ Vehicles" },
  { city: "Chennai", state: "Tamil Nadu", count: "550+ Vehicles" },
  { city: "Pune", state: "Maharashtra", count: "400+ Vehicles" },
  { city: "Mumbai & MMR", state: "Maharashtra", count: "350+ Vehicles" },
  { city: "Delhi NCR", state: "Delhi / Haryana", count: "300+ Vehicles" },
  { city: "Kolkata", state: "West Bengal", count: "150+ Vehicles" },
  { city: "Coimbatore", state: "Tamil Nadu", count: "100+ Vehicles" },
];

export const clientLogos = [
  "Infosys", "Wipro", "TCS", "Accenture", "Cognizant",
  "Capgemini", "Dell Technologies", "Amazon", "Flipkart",
  "IBM India", "HCL Tech", "Cisco Systems", "Oracle",
  "Samsung R&D", "Siemens", "Bosch India",
];

export const testimonials = [
  {
    quote: "MG Travels has been managing our employee transportation for over 6 years across Bangalore and Hyderabad. Their punctuality rate of over 99% and rapid command center support make them our most dependable partner.",
    name: "Rajesh Narayanan",
    designation: "Head of Facilities & Workplace Operations",
    company: "Tier-1 Global IT MNC",
  },
  {
    quote: "Their adherence to safety standards, especially the female employee safe-drop verification and 24/7 live monitoring, gives our HR and leadership team total peace of mind.",
    name: "Sunita Deshmukh",
    designation: "VP – People & Culture",
    company: "Fintech Enterprise, Pune",
  },
  {
    quote: "During our annual 3,000-delegate tech summit, MG Travels deployed 120+ luxury coaches and executive sedans flawlessly. Not a single delayed pickup.",
    name: "Anand Kulkarni",
    designation: "Director of Corporate Events",
    company: "Global Consulting Firm",
  },
];

export const certifications = [
  { name: "ISO 9001:2015", desc: "Quality Management Systems" },
  { name: "ISO 27001:2022", desc: "Information & Trip Data Security" },
  { name: "ISO 39001:2012", desc: "Road Traffic Safety Management" },
  { name: "100% Statutory Compliant", desc: "PF, ESI, RTO, Tax & Insurance" },
];

export const galleryImages = [
  { src: "/assets/Banners1_1782473562594-Bzey_v1T.png", title: "MG Travels Corporate Fleet Overview" },
  { src: "/assets/Banners2_1782473562595-Ca01j_AM.jpg", title: "Smart Mobility & Executive Fleet" },
  { src: "/assets/images-1_1782473562596-DaAypRqT.jpeg", title: "Executive Sedan Lineup" },
  { src: "/assets/images-2_1782473562596-B_3-sFpB.jpeg", title: "Innova Crysta Premium Operations" },
  { src: "/assets/images-4_1782473562595-CykvqH2q.jpeg", title: "Luxury Urbania & Mini Van Services" },
  { src: "/assets/images-5_1782473562595-Cea0MdgX.jpeg", title: "Deluxe AC Coach Fleet" },
];
