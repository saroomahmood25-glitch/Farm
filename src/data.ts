import { CropListing, SmartContract, NotificationItem } from "./types";

export const TRANSLATIONS = {
  EN: {
    // Brand
    brandName: "AgriPulse AI",
    subBrand: "Yala Sustainable Agricultural Network",
    switchRoleFarmer: "Switch to Farmer View",
    switchRoleBuyer: "Switch to Buyer View",
    farmerBadge: "Farmer Port",
    buyerBadge: "Verified Buyer",

    // Tabs
    tabProfile: "Profile",
    tabNotifications: "Notifications",
    tabPremiumHub: "Premium Hub",
    tabContracts: "Contracts",
    tabMarketplace: "Marketplace",

    // General Words
    trustScore: "Trust Score",
    trustScoreDesc: "Reflects successful delivery, quality metrics, and responsive trading.",
    verifiedDesc: "High integrity partner",
    completedTrades: "Completed Contracts",
    yalaLocation: "Yala, Thailand",
    kg: "kg",
    thb: "฿",
    saveWaste: "Zero-Waste",
    statusDrafting: "Drafting",
    statusBinding: "Binding",
    statusInTransit: "In-Transit",
    statusDelivered: "Completed & Paid",

    // Profile screen
    changeRolePrompt: "Change role simulation below:",
    mockUserStats: "AgriPulse Performance Statistics",
    averageRating: "Reliability & Quality Grading",
    cooperativeAffilation: "Yala Co-op Affiliation",

    // Notifications
    noNotifications: "No notifications yet",
    markAllRead: "Mark all as read",
    priceAlert: "Price Alert",
    demandAlert: "High Demand Indicator",

    // Premium Hub
    premiumHubTitleFarmer: "Smart Care AI Diagnostic Workspace",
    premiumHubTitleBuyer: "Buyer Priority Portal & Market Analytics",
    diagnoseSubtitle: "Take or upload a picture of leaf sickness, fruit rot, or pest invasion. Our AI assesses treatments and waste mitigation strategies instantly.",
    prioritySubtitle: "Access exclusive high-volume listings, temperature loggers, and Yala peak-season crop yield forecasting.",
    selectSample: "Select Yala Crop Leaf Sample to test AI:",
    uploadButton: "Upload leaf picture",
    diagnoseButton: "Run AI 'Smart Care' Diagnosis",
    analyzingText: "AgriPulse AI analyzing crop symptoms...",
    aiSuccess: "AI Diagnostic Analysis Completed",
    actionImmediate: "1. Immediate Treatment Plan",
    actionPrevention: "2. Long-term Crop Health Prevention",
    actionMitigation: "3. Post-Harvest Waste Mitigation",
    mitigationHighlight: "Sustainability Upcycling Idea",

    // Smart Contracts
    contractsTitle: "Zero-Waste Digital Escrow Contracts",
    contractTermSign: "Sign Digital Agreement",
    contractSigned: "Signed",
    contractStateLabel: "Contract State",
    stepDrafting: "Drafting Terms",
    stepBinding: "Securely Locked",
    stepInTransit: "On the Road (GPS Log)",
    stepDelivered: "Delivered & Funds Transferred",
    triggerPayment: "Confirm Delivery & Transfer Escrow",
    contractValue: "Contract Value",
    originDest: "Transit Pipeline",
    wasteSavedBag: "Waste Saved Offer",

    // Marketplace
    marketplaceTitle: "InstaDeal High-Velocity Feed",
    marketplaceSubtitle: "Shorts-style rapid fruit auctions. Source surplus directly to reduce regional post-harvest crop rot.",
    dealGrade: "Quality Level",
    harvestDetails: "Harvest Date",
    makeOfferBtn: "Initialize Smart Escrow",
    surplusBanner: "Surplus Flash Discount",

    // Surplus helper (Sustainability Mandate)
    haveSurplusTitle: "Report Harvest Surplus",
    haveSurplusDesc: "Do you have unused crops due to sudden rainfall or missed delivery? AgriPulse AI immediately coordinates dynamic pricing, local Yala cold storage, or processing plants to eliminate waste.",
    reportSurplusBtn: "Activate Sustainability Buffer",
    reportPopTitle: "AI Surplus Optimizer",
    surplusCropName: "Crop Name",
    surplusQty: "Quantity (kg)",
    surplusGrade: "Fruit Quality Grade",
    surplusReason: "Cause of Surplus",
    surplusReasonPlaceholder: "e.g., sudden heavy rainfall, buyer postponed order...",
    optimizeBtn: "Solve Surplus Waste with AI",
    optimizingText: "Calculating logistics & cold-storage vacancies..."
  },
  TH: {
    // Brand
    brandName: "AgriPulse AI",
    subBrand: "เครือข่ายเกษตรกรรมยั่งยืนจังหวัดยะลา",
    switchRoleFarmer: "สลับเป็นโหมดเกษตรกร",
    switchRoleBuyer: "สลับเป็นโหมดผู้ซื้อ",
    farmerBadge: "พอร์ตเกษตรกร",
    buyerBadge: "ผู้ซื้อที่ผ่านการรับรอง",

    // Tabs
    tabProfile: "โปรไฟล์",
    tabNotifications: "การแจ้งเตือน",
    tabPremiumHub: "พรีเมียมฮับ",
    tabContracts: "สัญญาอัจฉริยะ",
    tabMarketplace: "ตลาดด่วน",

    // General Words
    trustScore: "คะแนนความน่าเชื่อถือ",
    trustScoreDesc: "สะท้อนถึงการส่งมอบที่เสร็จสิ้น คุณภาพผลผลิต และความรวดเร็วในการติดต่อ",
    verifiedDesc: "พันธมิตรคุณภาพสูง",
    completedTrades: "สัญญาที่เสร็จสมบูรณ์",
    yalaLocation: "จ.ยะลา ประเทศไทย",
    kg: "กก.",
    thb: "บาท",
    saveWaste: "เลี่ยงของเหลือใช้",
    statusDrafting: "ร่างสัญญา",
    statusBinding: "ผูกมัดสัญญา",
    statusInTransit: "อยู่ระหว่างขนส่ง",
    statusDelivered: "ส่งมอบสำเร็จและชำระเงิน",

    // Profile screen
    changeRolePrompt: "สลับบทบาทการใช้งานด้านล่างนี้:",
    mockUserStats: "สถิติประสิทธิภาพการทำงาน AgriPulse",
    averageRating: "ระดับความน่าเชื่อถือและการคัดเกรด",
    cooperativeAffilation: "สังกัดกลุ่มสหกรณ์ยะลา",

    // Notifications
    noNotifications: "ยังไม่มีการแจ้งเตือนในขณะนี้",
    markAllRead: "ทำเครื่องหมายว่าอ่านแล้วทั้งหมด",
    priceAlert: "แจ้งเตือนราคาปรับเปลี่ยน",
    demandAlert: "สัญญาณความต้องการซื้อสูง",

    // Premium Hub
    premiumHubTitleFarmer: "ระบบวินิจฉัยโรคพืชด้วยปัญญาประดิษฐ์ Smart Care",
    premiumHubTitleBuyer: "พอร์ทัลสิทธิ์พิเศษสำหรับผู้ซื้อและการวิเคราะห์ตลาด",
    diagnoseSubtitle: "ถ่ายหรืออัปโหลดภาพใบพืชที่ป่วย ผลไม้เน่า หรือศัตรูพืชรบกวน ระบบปัญญาประดิษฐ์จะวิเคราะห์วิธีรักษาเร่งด่วนและแนะแนวทางจัดการผลผลิตเพื่อลดการเน่าเสียทันที",
    prioritySubtitle: "เข้าถึงรายการพืชผลระดับซุปเปอร์พรีเมียม แผนภูมิบันทึกอุณหภูมิ และระบบทำนายผลผลิตยะลาตามฤดูกาลล่วงหน้า",
    selectSample: "เลือกตัวอย่างใบพืชยะลาเพื่อทดสอบระบบ AI:",
    uploadButton: "อัปโหลดรูปใบพืช",
    diagnoseButton: "เรียกใช้ระบบ AI ตรวจสอบ 'Smart Care'",
    analyzingText: "ระบบปัญญาประดิษฐ์ AgriPulse กำลังตรวจวิเคราะห์อาการพืช...",
    aiSuccess: "เสร็จสิ้นการประเมินวิเคราะห์โรคและป้องภัยโรคพืช",
    actionImmediate: "1. แผนการรักษาและดูแลทันที (Immediate)",
    actionPrevention: "2. การป้องกันโรคพืชในระยะยาว (Prevention)",
    actionMitigation: "3. การแปรรูป/จัดการของเสียเพื่อเลี่ยงการทิ้งขว้าง (Waste Mitigation)",
    mitigationHighlight: "แนวทางเพิ่มมูลค่าลดการขยะฟุ่มเฟือย",

    // Smart Contracts
    contractsTitle: "สัญญาการชำระเงินรับฝากแบบดิจิทัลไร้ขยะ (Digital Escrow)",
    contractTermSign: "ลงนามข้อตกลงดิจิทัล",
    contractSigned: "ลงนามเสร็จสิ้น",
    contractStateLabel: "สถานะสัญญา",
    stepDrafting: "ร่างเงื่อนไข",
    stepBinding: "ระบบล็อกเงินมัดจำ",
    stepInTransit: "อยู่ระหว่างขนส่งพัสดุ (บันทึก GPS)",
    stepDelivered: "ส่งมอบแล้วและกองทุนโอนทันที",
    triggerPayment: "ยืนยันการรับมอบ & ปล่อยการโอนชำระเงิน",
    contractValue: "มูลค่าสัญญารวม",
    originDest: "ทิศทางการขนส่ง",
    wasteSavedBag: "เป้าหมายการประหยัดของเสีย",

    // Marketplace
    marketplaceTitle: "ช่องทางซื้อขายผลผลิตด่วนแบบทันที (InstaDeal)",
    marketplaceSubtitle: "การประมูลผลไม้อย่างรวดเร็วในรูปแบบฟีดวีดีโอ/สไลด์แนวตั้งรับซื้อตรงจุด เพื่อเลี่ยงการล้นตลาดส่งกลิ่นเน่าเสียในยะลา",
    dealGrade: "เกรดคุณภาพผลผลิต",
    harvestDetails: "วันที่ถอนเกี่ยวขน",
    makeOfferBtn: "เริ่มร่างระบบสัญญาเอสโครว์",
    surplusBanner: "พืชผลล้นตลาดลดราคาพิเศษ"
  }
};

export const MOCK_CROP_LISTINGS: CropListing[] = [
  {
    id: "lst-1",
    cropName: "Monthong Durian (ทุเรียนหมอนทอง)",
    grade: "Grade A",
    pricePerKg: 165,
    availableKg: 850,
    farmerName: "Somchai Srisawat (สมชาย ศรีสวัสดิ์)",
    farmerTrustScore: 98,
    location: "Bannang Sata, Yala (อ.บันนังสตา จ.ยะลา)",
    isSurplusAlert: false,
    imageFilename: "https://images.unsplash.com/photo-1595124239101-7b0b30bb63e5?w=500&auto=format&fit=crop&q=60",
    colorTheme: "from-emerald-500 to-teal-700",
    harvestDate: "2026-06-03"
  },
  {
    id: "lst-2",
    cropName: "Yala Sweet Mangosteen (มังคุดยะลา)",
    grade: "Grade B",
    pricePerKg: 45,
    availableKg: 1200,
    farmerName: "Anong Sukjai (อนงค์ สุขใจ)",
    farmerTrustScore: 95,
    location: "Krong Pinang, Yala (อ.กรงปินัง จ.ยะลา)",
    isSurplusAlert: true, // Rainy season surplus!
    imageFilename: "https://images.unsplash.com/photo-1591543620767-58476214501a?w=500&auto=format&fit=crop&q=60",
    colorTheme: "from-purple-600 to-indigo-900",
    harvestDate: "2026-06-04"
  },
  {
    id: "lst-3",
    cropName: "Rambutan Rongrien (เงาะโรงเรียนยะลา)",
    grade: "Grade A",
    pricePerKg: 35,
    availableKg: 600,
    farmerName: "Prasert Kaewdee (ประเสริฐ แก้วดี)",
    farmerTrustScore: 91,
    location: "Betong, Yala (อ.เบตง จ.ยะลา)",
    isSurplusAlert: false,
    imageFilename: "https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500&auto=format&fit=crop&q=60",
    colorTheme: "from-red-500 to-orange-700",
    harvestDate: "2026-06-02"
  },
  {
    id: "lst-4",
    cropName: "Yala Honey Orange (ส้มโชกุนยะลา)",
    grade: "Grade A",
    pricePerKg: 95,
    availableKg: 400,
    farmerName: "Preecha Phueakmontri (ปรีชา เผือกมนตรี)",
    farmerTrustScore: 97,
    location: "Tharnto, Yala (อ.ธารโต จ.ยะลา)",
    isSurplusAlert: false,
    imageFilename: "https://images.unsplash.com/photo-1557800636-894a64c1696f?w=500&auto=format&fit=crop&q=60",
    colorTheme: "from-amber-500 to-orange-600",
    harvestDate: "2026-06-05"
  }
];

export const MOCK_CONTRACTS: SmartContract[] = [
  {
    id: "ct-101",
    cropName: "Monthong Durian (ทุเรียนหมอนทอง)",
    quantityKg: 1500,
    grade: "Grade A",
    pricePerKgCode: 150,
    totalValue: 225000,
    farmerName: "Somchai Srisawat (สมชาย ศรีสวัสดิ์)",
    buyerName: "Asia Fresh Exporter Ltd. (บจก. เอเชีย เฟรช เอ็กซ์พอร์ต)",
    origin: "Bannang Sata, Yala",
    destination: "Laem Chabang Port, Chonburi",
    status: "IN_TRANSIT",
    deliveryDate: "2026-06-08",
    wasteReductionBadge: true,
    notes: "Temperature logged to remain under 14°C to prevent early fermentation.",
    signedByFarmer: true,
    signedByBuyer: true,
    autoPaymentTriggered: false,
    history: [
      { status: "DRAFTING", timestamp: "2026-06-03 10:15", description: "Terms created at 150 THB/kg." },
      { status: "BINDING", timestamp: "2026-06-04 09:30", description: "Escrow funds 225,000 THB locker locked." },
      { status: "IN_TRANSIT", timestamp: "2026-06-05 08:00", description: "Freight departed Bannang Sata cooperative." }
    ]
  },
  {
    id: "ct-102",
    cropName: "Yala Sweet Mangosteen (มังคุดยะลา)",
    quantityKg: 800,
    grade: "Grade B",
    pricePerKgCode: 38,
    totalValue: 30400,
    farmerName: "Anong Sukjai (อนงค์ สุขใจ)",
    buyerName: "Bangkok Central Fruit Market (ผู้แทนตลาดไท ประยูร)",
    origin: "Krong Pinang, Yala",
    destination: "Talaad Thai, Pathum Thani",
    status: "DRAFTING",
    deliveryDate: "2026-06-11",
    wasteReductionBadge: true,
    notes: "Dynamic pricing applied due to rainfall peak. Safe-upcycle priority.",
    signedByFarmer: true,
    signedByBuyer: false,
    autoPaymentTriggered: false,
    history: [
      { status: "DRAFTING", timestamp: "2026-06-05 14:00", description: "Farmer signed rain surplus emergency draft." }
    ]
  }
];

export const MOCK_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "nt-1",
    titleEN: "Bangkok Buyer Requested Mangosteen Grade B",
    titleTH: "ผู้ซื้อจากกรุงเทพฯ ร้องขอมังคุดเกรด B ตู้ด่วน",
    messageEN: "A buyer from Talad Thai wants 1,000kg. Sign the contract draft to lock in zero waste pricing.",
    messageTH: "ผู้ซื้อตลาดไทต้องการด่วน 1,000 กก. ลงชื่อในร่างสัญญากดราคาพิเศษด่วนหลีกเลี่ยงของตกค้างเน่าเสีย",
    type: "DEMAND",
    timestamp: "10 minutes ago",
    read: false
  },
  {
    id: "nt-2",
    titleEN: "Your Escrow locked for Durian Contract #101",
    titleTH: "เงินฝากเอสโครว์ถูกล็อกไว้สำหรับสัญญาทุเรียน #101 เรียบร้อย",
    messageEN: "225,000 THB is secured in digital locker. Deliver with peace of mind. Auto-unlock triggered on QR check.",
    messageTH: "เงินจำนวน 225,000 บาท ได้รับการค้ำประกันไว้ในระบบแล้ว เริ่มการขนส่งด้วยความมั่นใจ ปลดล็อกเมื่อสแกน QR ปลายทาง",
    type: "CONTRACT",
    timestamp: "4 hours ago",
    read: false
  },
  {
    id: "nt-3",
    titleEN: "Yala Wet Season Alert: Extreme Rainfall Warning",
    titleTH: "คำเตือนภัยฤดูฝนยะลา: ปริมาณน้ำฝนหนาแน่นสะสม",
    messageEN: "Heavy rain in Bannang Sata. Protect crops and immediately activate Sustainability Buffer options in Premium Hub.",
    messageTH: "ฝนตกหนักสะสมในอำเภอบันนังสตา ป้องกันสวนของท่านและเตรียมกดคำนวณการใช้ตู้เย็นป้องภัยพืชผลเน่าในพรีเมียมฮับ",
    type: "ALERT",
    timestamp: "1 day ago",
    read: true
  }
];

export const SICK_SAMPLE_LEAVES = [
  {
    id: "durian-blight",
    nameEN: "Monthong Leaf Blight Damage (โรคใบไหม้ทุเรียน)",
    nameTH: "อาการใบไหม้จากเชื้อราในสุสานทุเรียนหมอนทอง",
    crop: "Durian",
    description: "Necrotic brown lesions with yellow halo, propagating from leaf margins.",
    sampleImage: "https://images.unsplash.com/photo-1508588626435-ae63090cb332?w=300&auto=format&fit=crop&q=60" // textured organic leaf with spots
  },
  {
    id: "mangosteen-spot",
    nameEN: "Mangosteen Acid Leaf Spot (โรคใบจุดใบตึงมังคุด)",
    nameTH: "จุดกลมสีน้ำตาลบุ๋มลึกลวกน้ำในใบทรงกลมของมังคุด",
    crop: "Mangosteen",
    description: "Concentric circular target spots, reducing active photosynthesis rates.",
    sampleImage: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?w=300&auto=format&fit=crop&q=60" // plant spotting
  },
  {
    id: "orange-yellow",
    nameEN: "Shogun Orange Chlorosis (การขาดแร่ธาตุใบเหลืองส้มโชกุน)",
    nameTH: "อาการเส้นใบเหลืองซีดไร้สารอาหารในส้มโชกุนยะลา",
    crop: "Honey Orange",
    description: "Interveinal chlorosis indicating critical nitrogen/magnesium deficiency.",
    sampleImage: "https://images.unsplash.com/photo-1524340798579-22dbde677c38?w=300&auto=format&fit=crop&q=60" // yellowish leaves
  }
];
