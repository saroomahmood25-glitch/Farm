import React, { useState, useEffect, useRef } from "react";
import {
  Sprout,
  ShieldCheck,
  FileText,
  Bell,
  User,
  Sparkles,
  Upload,
  Plus,
  Trash2,
  Globe,
  ChevronRight,
  Check,
  Activity,
  Workflow,
  ArrowRight,
  TrendingUp,
  MapPin,
  AlertTriangle,
  FileSpreadsheet,
  RotateCw,
  Clock,
  ExternalLink,
  ChevronDown,
  Coins,
  Cpu,
  BadgeAlert,
  Send
} from "lucide-react";
import {
  UserProfile,
  SmartContract,
  CropListing,
  NotificationItem,
  SmartCareAnalysis,
  Role,
  Language
} from "./types";
import {
  TRANSLATIONS,
  MOCK_CROP_LISTINGS,
  MOCK_CONTRACTS,
  MOCK_NOTIFICATIONS,
  SICK_SAMPLE_LEAVES
} from "./data";

export default function App() {
  // --- Global States ---
  const [lang, setLang] = useState<Language>("EN");
  const [role, setRole] = useState<Role>("FARMER");
  const [activeTab, setActiveTab] = useState<string>("HUB"); // HUB, MARKET, CONTRACTS, NOTIFICATIONS, PROFILE

  // Translate shorthand helper
  const t = TRANSLATIONS[lang];

  // --- Core Mock Databases in active memory (enables persistent flows) ---
  const [contracts, setContracts] = useState<SmartContract[]>(MOCK_CONTRACTS);
  const [cropListings, setCropListings] = useState<CropListing[]>(MOCK_CROP_LISTINGS);
  const [notifications, setNotifications] = useState<NotificationItem[]>(MOCK_NOTIFICATIONS);

  // --- Dynamic User Profile Profiles (switchable) ---
  const [farmerProfile, setFarmerProfile] = useState<UserProfile>({
    name: "Somchai Kittisuk (สมชาย กิตติสุข)",
    role: "FARMER",
    location: "Bannang Sata, Yala (อ.บันนังสตา จ.ยะลา)",
    trustScore: 94,
    phone: "+66 81-555-0192",
    verified: true,
    farmNameOrEnterprise: "Yala Monthong Gold Estate (สวนยะลาทุเรียนทอง)",
    completedContractsCount: 42
  });

  const [buyerProfile, setBuyerProfile] = useState<UserProfile>({
    name: "Ravi Varadhan (คุณระวี อาสาธน)",
    role: "BUYER",
    location: "Phathum Thani Gateway (กรุงเทพฯและปริมณฑล)",
    trustScore: 97,
    phone: "+66 22-901-8812",
    verified: true,
    farmNameOrEnterprise: "Asia Fresh Premium Exporters plc (บจก. เอเชีย เฟรช เอ็กซ์พอร์ต)",
    completedContractsCount: 118
  });

  const activeProfile = role === "FARMER" ? farmerProfile : buyerProfile;

  // --- Smart Care Crop Diagnostics States ---
  const [selectedLeafSampleId, setSelectedLeafSampleId] = useState<string>("");
  const [uploadedImageBase64, setUploadedImageBase64] = useState<string>("");
  const [customCropInput, setCustomCropInput] = useState<string>("Durian Leaf");
  const [diagnosisResult, setDiagnosisResult] = useState<SmartCareAnalysis | null>(null);
  const [loadingDiagnosis, setLoadingDiagnosis] = useState<boolean>(false);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // --- Sustainability Buffer / Surplus Optimization Loader ---
  const [isSurplusOpen, setIsSurplusOpen] = useState<boolean>(false);
  const [surplusCropName, setSurplusCropName] = useState<string>("Yala Sweet Mangosteen");
  const [surplusQty, setSurplusQty] = useState<number>(1200);
  const [surplusGrade, setSurplusGrade] = useState<"Grade A" | "Grade B" | "Grade C">("Grade B");
  const [surplusReason, setSurplusReason] = useState<string>("Heavy rains flooding main collection point");
  const [surplusAdviceResult, setSurplusAdviceResult] = useState<any | null>(null);
  const [loadingSurplusAdvice, setLoadingSurplusAdvice] = useState<boolean>(false);

  // --- Contract Negotiation AI Assistant States ---
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [activeNegotiateContractId, setActiveNegotiateContractId] = useState<string>("ct-102");
  const [chatMessages, setChatMessages] = useState<any[]>([
    {
      role: "model",
      content: lang === "TH"
        ? "สวัสดีครับ ยินดีต้อนรับสู่ระบบร่วมเจรจาอัจฉริยะ AgriPulse AI! ผมสามารถวิเคราะห์เงื่อนไขของสัญญา #102 ได้อย่างโปร่งใส เพื่อให้ทุกฝ่ายได้รับประโยชน์สูงสุดและจัดการปริมาณผลผลิตได้เหมาะสมครับ ท่านต้องการสอบถามเกี่ยวกับราคากลางยะลาหรือเปลี่ยนรอบขนส่งอย่างไรดีครับ?"
        : "Welcome to AgriPulse AI Contract Copilot. I am analyzing layout terms for Contract #102. Ask me about custom price indices, secure cold storage reserves, or dynamic buffer safety terms!"
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [loadingChat, setLoadingChat] = useState<boolean>(false);

  // --- Add Custom Listing Form Tool (Farmers) ---
  const [isAddListingOpen, setIsAddListingOpen] = useState<boolean>(false);
  const [newCropName, setNewCropName] = useState<string>("");
  const [newCropGrade, setNewCropGrade] = useState<"Grade A" | "Grade B" | "Grade C">("Grade A");
  const [newCropPrice, setNewCropPrice] = useState<number>(80);
  const [newCropVolume, setNewCropVolume] = useState<number>(500);
  const [newCropLocation, setNewCropLocation] = useState<string>("Tharnto, Yala");
  const [newCropTheme, setNewCropTheme] = useState<string>("from-emerald-500 to-teal-700");

  // --- Add custom mock notification helper ---
  const triggerNotification = (titleEN: string, titleTH: string, messageEN: string, messageTH: string) => {
    const newItem: NotificationItem = {
      id: "nt-custom-" + Date.now(),
      titleEN,
      titleTH,
      messageEN,
      messageTH,
      type: "SYSTEM",
      timestamp: "Just now",
      read: false
    };
    setNotifications(prev => [newItem, ...prev]);
  };

  // --- Trigger Diagnosis with Real API ---
  const handleDiagnose = async () => {
    setLoadingDiagnosis(true);
    setDiagnosisResult(null);

    let activeCrop = customCropInput;
    let base64Payload = uploadedImageBase64;

    // If sample leaf is chosen instead of upload
    if (selectedLeafSampleId && !uploadedImageBase64) {
      const foundSample = SICK_SAMPLE_LEAVES.find(s => s.id === selectedLeafSampleId);
      if (foundSample) {
        activeCrop = foundSample.crop;
        // Since we don't have base64 local image easily, we pass empty and have server fall back or generate via metadata
      }
    }

    try {
      const res = await fetch("/api/diagnose", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          imageBase64: base64Payload || null,
          cropType: activeCrop,
          lang: lang
        })
      });

      const responseData = await res.json();
      if (responseData.success && responseData.data) {
        setDiagnosisResult(responseData.data);
        triggerNotification(
          `AI Diagnosis Complete for ${activeCrop}`,
          `วิเคราะห์โรคพืชด้วย AI สำหรับ ${activeCrop} เสร็จสมบูรณ์`,
          `AI analyzed the leaves and produced an Organic Action Plan.`,
          `ระบบ AI ทำการประเมินใบพืชและวิเคราะห์แผนฟื้นฟูอินทรีย์เรียบร้อยแล้ว`
        );
      } else {
        throw new Error(responseData.error || "Failed payload simulation");
      }
    } catch (e: any) {
      console.error(e);
    } finally {
      setLoadingDiagnosis(false);
    }
  };

  // --- Trigger Surplus Optimization with Real Server API ---
  const handleOptimizeSurplus = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingSurplusAdvice(true);
    setSurplusAdviceResult(null);

    try {
      const res = await fetch("/api/surplus-advise", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropName: surplusCropName,
          quantityKg: surplusQty,
          grade: surplusGrade,
          reason: surplusReason,
          lang: lang
        })
      });

      const data = await res.json();
      if (data.success && data.data) {
        setSurplusAdviceResult(data.data);
        triggerNotification(
          `Surplus Recovery Solution calculated for ${surplusCropName}`,
          `คำนวณทางออกการกู้ภัยผลผลิตเหลือกินเหลือใช้สำหรับ ${surplusCropName}`,
          `Dynamic discounting and storage buffer are ready for deployment.`,
          `เตรียมช่องทางขายลดราคาและตัวช่วยลดการสูญเสียอาหารพร้อมใช้งาน`
        );
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingSurplusAdvice(false);
    }
  };

  // --- Handle AI Contract Negotiation Copilot Chat ---
  const handleSendChatMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = { role: "user", content: chatInput };
    const updatedMessages = [...chatMessages.map(m => ({
      role: m.role === "model" ? "model" : "user",
      content: m.content
    })), userMsg];

    setChatMessages(prev => [...prev, { role: "user", content: chatInput }]);
    setChatInput("");
    setLoadingChat(true);

    try {
      const res = await fetch("/api/negotiate-advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          lang: lang,
          contextRole: role
        })
      });

      const data = await res.json();
      if (data.success) {
        setChatMessages(prev => [...prev, { role: "model", content: data.text }]);
      } else {
        throw new Error();
      }
    } catch (err) {
      setChatMessages(prev => [...prev, {
        role: "model",
        content: lang === "TH"
          ? "ขออภัยด้วยครับ ดูเหมือนระบบเครือข่ายหล่นหายชั่วครู่ ขออภัยในความไม่สะดวก!"
          : "Apologies, network fluctuation occurred. AgriPulse AI continues keeping watch over the contract status."
      }]);
    } finally {
      setLoadingChat(false);
    }
  };

  // --- Trigger escrow contract generation from Marketplace item ---
  const handleCreateContractFromFeed = (item: CropListing) => {
    // Generate secure contract ID
    const newId = `ct-${Date.now().toString().slice(-4)}`;
    const value = item.pricePerKg * item.availableKg;

    const newContract: SmartContract = {
      id: newId,
      cropName: item.cropName,
      quantityKg: item.availableKg,
      grade: item.grade,
      pricePerKgCode: item.pricePerKg,
      totalValue: value,
      farmerName: item.farmerName,
      buyerName: role === "BUYER" ? activeProfile.name : "Bangkok Organic Exporters",
      origin: item.location,
      destination: role === "BUYER" ? "Phathum Thani Distribution Center" : "Central Bangkok Distribution Terminal",
      status: "DRAFTING",
      deliveryDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
      wasteReductionBadge: true,
      notes: "Auto-initiated via InstaDeal high-velocity dashboard.",
      signedByFarmer: role === "FARMER" ? true : false,
      signedByBuyer: role === "BUYER" ? true : false,
      autoPaymentTriggered: false,
      history: [
        { status: "DRAFTING", timestamp: "Just now", description: `Draft generated by ${activeProfile.name}. Escrow calculation locked.` }
      ]
    };

    setContracts(prev => [newContract, ...prev]);
    setActiveTab("CONTRACTS");

    // Smooth transition
    triggerNotification(
      `Smart Escrow Initiated: ${item.cropName}`,
      `สร้างตราสารรับฝากเงินอัจฉริยะสำหรับ ${item.cropName} สำเร็จ`,
      `Contract terms draft configured for ${item.availableKg}kg. Negotiate or sign to secure delivery.`,
      `จัดทำร่างข้อมูลส่งมอบ ${item.availableKg} กิโลกรัม เรียบร้อยแล้ว โปรดทำการลงนามคู่เพื่อล็อกเงินมัดจำป้องกันพืชผลเน่าเสีย`
    );
  };

  // --- Progress state machine of selected contract ---
  const handleProgressContract = (contractId: string) => {
    setContracts(prev => prev.map(c => {
      if (c.id !== contractId) return c;

      let nextStatus = c.status;
      const history = [...c.history];

      if (c.status === "DRAFTING") {
        nextStatus = "BINDING";
        history.push({
          status: "BINDING",
          timestamp: "Just now",
          description: "Both partners completed multi-signature verification. Payment funds 100% frozen in secure local digital vault."
        });
        triggerNotification(
          `Escrow funds secured for Contract #${c.id}`,
          `เงินฝากค้ำประกันล๊อคแล้วสัญญาลำดับ #${c.id}`,
          `Safe holding active. Transit can begin without risk of deadweight waste.`,
          `การันตีเงินชำระเสร็จสิ้น เกษตรกรผู้ผลิตพร้อมทำการขนส่งได้ทันที`
        );
      } else if (c.status === "BINDING") {
        nextStatus = "IN_TRANSIT";
        history.push({
          status: "IN_TRANSIT",
          timestamp: "Just now",
          description: "Carrier picked up refrigerated container. GPS tracker activated with telemetry recording temperature levels."
        });
        triggerNotification(
          `Transit started: Contract #${c.id}`,
          `เริ่มขนส่งแล้ว: หน้าสัญญา #${c.id}`,
          `Refrigerated container on route. Stream live logs from central portal.`,
          `รถขนส่งปรับอุณหภูมิออกจากสหกรณ์ยะลาแล้ว สามารถตรวจสอบจีพีเอสแบบเรียลไทม์`
        );
      } else if (c.status === "IN_TRANSIT") {
        nextStatus = "DELIVERED_PAYMENT";
        history.push({
          status: "DELIVERED_PAYMENT",
          timestamp: "Just now",
          description: "Receiver scanned delivery secure QR code. Funds released instantly to farmer bank account."
        });
        // Rewards: Increase trust score for successful delivery
        if (role === "FARMER") {
          setFarmerProfile(p => ({ ...p, trustScore: Math.min(100, p.trustScore + 2), completedContractsCount: p.completedContractsCount + 1 }));
        } else {
          setBuyerProfile(p => ({ ...p, trustScore: Math.min(100, p.trustScore + 1), completedContractsCount: p.completedContractsCount + 1 }));
        }
        triggerNotification(
          `Instant Payment Payout: Contract #${c.id}`,
          `กระแสเงินโอนทันทีสำหรับ สัญญา #${c.id}`,
          `Transaction settled. ${c.totalValue.toLocaleString()} THB moved safely. Waste avoided.`,
          `การจับคู่สำเร็จเสร็จสิ้น โอนเงินมูลค่า ${c.totalValue.toLocaleString()} บาท ไปยังบัญชีเกษตรยะลาเรียบร้อย ลดขยะอุตสาหกรรมทางการเกษตร`
        );
      }

      return {
        ...c,
        status: nextStatus,
        history
      };
    }));
  };

  // --- Sign terms ---
  const handleSignContract = (contractId: string, signatoryRole: Role) => {
    setContracts(prev => prev.map(c => {
      if (c.id !== contractId) return c;
      const updated = {
        ...c,
        signedByFarmer: signatoryRole === "FARMER" ? true : c.signedByFarmer,
        signedByBuyer: signatoryRole === "BUYER" ? true : c.signedByBuyer,
      };

      // If both signed, trigger BINDING automatically
      if (updated.signedByFarmer && updated.signedByBuyer && updated.status === "DRAFTING") {
        updated.status = "BINDING";
        updated.history.push({
          status: "BINDING",
          timestamp: "Just now",
          description: "Digital keys signed. Escrow smart collateral locked in vault."
        });
      }

      return updated;
    }));
  };

  // --- Create custom Crop Listing (Farmers) ---
  const handleAddCustomListing = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCropName.trim()) return;

    const newListing: CropListing = {
      id: "lst-custom-" + Date.now(),
      cropName: newCropName,
      grade: newCropGrade,
      pricePerKg: newCropPrice,
      availableKg: newCropVolume,
      farmerName: farmerProfile.name,
      farmerTrustScore: farmerProfile.trustScore,
      location: newCropLocation,
      isSurplusAlert: false,
      imageFilename: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?w=500&auto=format&fit=crop&q=60", // dynamic green organic leaf background
      colorTheme: newCropTheme,
      harvestDate: new Date().toISOString().split("T")[0]
    };

    setCropListings(prev => [newListing, ...prev]);
    setIsAddListingOpen(false);

    // Reset fields
    setNewCropName("");
    setNewCropPrice(80);
    setNewCropVolume(500);

    triggerNotification(
      `Crop Listing Created: ${newCropName}`,
      `ลงประกาศผลผลิตแล้ว: ${newCropName}`,
      `Your produce of ${newCropVolume}kg Grade ${newCropGrade} has been listed on the marketplace feed.`,
      `ผลผลิตยะลาเกรดพิเศษ ${newCropVolume} กก. ขึ้นประกาศที่หน้าตลาดด่วนแล้ว เพื่อเตรียมแมตช์ผู้ซื้อ`
    );
  };

  // --- Support real file uploads with base64 conversion ---
  const handleImageUploadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageBase64(reader.result as string);
        setSelectedLeafSampleId(""); // Clear sample selection
        setCustomCropInput(file.name.replace(/\.[^/.]+$/, ""));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImageBase64(reader.result as string);
        setSelectedLeafSampleId(""); 
        setCustomCropInput(file.name.replace(/\.[^/.]+$/, ""));
      };
      reader.readAsDataURL(file);
    }
  };

  // Mark single read
  const toggleReadNotification = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  // Mark all read
  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  return (
    <div id="agripulse-app-root" className="min-h-screen bg-[#FDFBF7] text-[#2D3A14] font-sans flex flex-col antialiased">
      
      {/* 1. Header / Status Bar */}
      <header id="app-header" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E1D8] transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          
          {/* Logo & Subtitle */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#4A5D23] rounded-2xl flex items-center justify-center transition-transform hover:scale-105 shadow-md shadow-[#4A5D23]/10">
              <Sprout className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-extrabold tracking-tight text-[#1A2408]">
                  {t.brandName}
                </span>
                <span className="text-[10px] bg-[#D17B46]/10 text-[#D17B46] font-extrabold px-1.5 py-0.5 rounded-md uppercase tracking-wider">
                  Yala Hub
                </span>
              </div>
              <p className="text-[11px] text-[#6B7552] font-semibold uppercase tracking-wider">
                {t.subBrand}
              </p>
            </div>
          </div>

          {/* Settings / Badges & Gauge */}
          <div className="flex items-center gap-4 sm:gap-6">
            
            {/* Language Switch */}
            <div className="flex bg-[#F2EFE9] p-1 rounded-full text-[11px] font-bold shadow-sm">
              <button
                onClick={() => setLang("EN")}
                className={`px-3 py-1 rounded-full transition-all duration-200 ${
                  lang === "EN" ? "bg-white text-[#4A5D23] shadow-xs" : "text-[#8C8472] hover:text-[#4A5D23]"
                }`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("TH")}
                className={`px-3 py-1 rounded-full transition-all duration-200 ${
                  lang === "TH" ? "bg-white text-[#4A5D23] shadow-xs" : "text-[#8C8472] hover:text-[#4A5D23]"
                }`}
              >
                TH
              </button>
            </div>

            {/* Simulated Live Trust Score Badge */}
            <div className="flex items-center gap-2.5 bg-[#F2F7E9] px-3 py-1.5 sm:px-4 sm:py-2 rounded-2xl border border-[#D1E2C4]">
              <div className="flex flex-col items-end">
                <span className="text-[9px] uppercase font-bold text-[#4A5D23] tracking-wider opacity-80">
                  {t.trustScore}
                </span>
                <span className="text-sm sm:text-base font-extrabold text-[#1A2408] leading-none">
                  {activeProfile.trustScore}%
                </span>
              </div>
              <div className="w-8 h-8 rounded-full bg-[#4A5D23] flex items-center justify-center text-white font-extrabold text-[11px] scale-95 origin-center">
                {activeProfile.trustScore >= 95 ? "A+" : "A"}
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* Hero Banner / Notification Sticky Alert */}
      <div className="bg-[#F2F7E9] border-b border-[#D1E2C4] py-2 px-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#2D3A14]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#D17B46] animate-pulse"></span>
            <p className="font-semibold">
              {lang === "TH" 
                ? "สภาพภูมิอากาศยะลาขณะนี้: พบพายุฝนฟ้าคะนองในท้องที่บันนังสตา แนะนำให้ตรวจสอบระบบ Smart Care เพื่อรักษาใบพืชทันที" 
                : "Live Yala Climate: Heavy downpours reported around Bannang Sata region. Keep close eyes on fruit moisture logs."}
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={() => {
                setRole(role === "FARMER" ? "BUYER" : "FARMER");
                triggerNotification(
                  `Changed simulated view to ${role === "FARMER" ? "BUYER" : "FARMER"}`,
                  `สลับบทบาทการจำลองเป็น ${role === "FARMER" ? "ผู้ซื้อ" : "เกษตรกร"} เรียบร้อยแล้ว`,
                  `Workspace loaded coordinates and settings for registered account type.`,
                  `โหลดการตั้งค่าความปลอดภัยและพอร์ตโฟลิโอข้อมูลสำหรับบัญชีจำลองได้รับการอัปเดตแล้ว`
                );
              }}
              className="underline hover:text-[#4A5D23] font-bold text-[11px]"
            >
              {role === "FARMER" ? t.switchRoleBuyer : t.switchRoleFarmer}
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
        
        {/* UPPER BANNER AND USER STATS ROW */}
        <section id="user-context-banner" className="bg-white rounded-3xl p-5 border border-[#E5E1D8] shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-[20px] bg-gradient-to-br from-[#8C9B6A] to-[#4A5D23] flex items-center justify-center text-white font-extrabold text-lg shadow-sm">
              {activeProfile.name[0]}
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-widest font-black text-[#8C8472]">
                {role === "FARMER" ? t.farmerBadge : t.buyerBadge}
              </p>
              <h2 className="text-lg font-bold text-[#1A2408]">{activeProfile.name}</h2>
              <div className="flex items-center gap-1.5 text-xs text-[#6B7552] font-medium mt-0.5">
                <MapPin className="w-3.5 h-3.5 text-[#D17B46] shrink-0" />
                <span>{activeProfile.location}</span>
                <span className="w-1 h-1 rounded-full bg-[#E5E1D8]"></span>
                <span className="text-[#4A5D23] font-bold text-[11px] bg-[#F2F7E9] px-1.5 py-0.2 rounded">
                  {t.verifiedDesc}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 w-full sm:w-auto">
            <div className="bg-[#F9F8F4] px-4 py-2.5 rounded-2xl border border-[#E5E1D8]/60">
              <span className="text-[9px] uppercase font-bold text-[#8C8472] tracking-wider block">
                {t.completedTrades}
              </span>
              <p className="text-lg font-extrabold text-[#1A2408]">
                {activeProfile.completedContractsCount}
              </p>
            </div>
            <div className="bg-[#F9F8F4] px-4 py-2.5 rounded-2xl border border-[#E5E1D8]/60">
              <span className="text-[9px] uppercase font-bold text-[#8C8472] tracking-wider block">
                {lang === "TH" ? "ลดการเน่าเสียสะสม" : "Waste Prevented"}
              </span>
              <p className="text-lg font-extrabold text-[#4A5D23]">
                {role === "FARMER" ? "88.4%" : "96.1%"}
              </p>
            </div>
            <div className="hidden lg:block bg-[#F2F7E9] px-4 py-2.5 rounded-2xl border border-[#D1E2C4]">
              <span className="text-[9px] uppercase font-bold text-[#4A5D23] tracking-smaller block">
                {lang === "TH" ? "สังกัดเกษตรกรรม" : "Alliance Affiliation"}
              </span>
              <p className="text-xs font-bold text-[#2D3A14] truncate mt-1">
                {role === "FARMER" ? "ยะลากลุ่มแปลงใหญ่" : "Yala Cooperatives"}
              </p>
            </div>
          </div>
        </section>

        {/* INTERACTIVE NAVIGATION CONTROL (5 TABS ARCHITECTURE) */}
        <div className="flex bg-[#F2EFE9]/75 p-1 rounded-2xl border border-[#E5E1D8] text-xs font-bold w-full overflow-x-auto whitespace-nowrap self-start shadow-inner gap-1">
          <button
            onClick={() => setActiveTab("HUB")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-150 shrink-0 ${
              activeTab === "HUB"
                ? "bg-white text-[#4A5D23] shadow-sm"
                : "text-[#8C8472] hover:text-[#4A5D23]"
            }`}
          >
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>{t.tabPremiumHub}</span>
          </button>
          
          <button
            onClick={() => setActiveTab("MARKET")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-150 shrink-0 ${
              activeTab === "MARKET"
                ? "bg-white text-[#4A5D23] shadow-sm"
                : "text-[#8C8472] hover:text-[#4A5D23]"
            }`}
          >
            <Activity className="w-4 h-4 shrink-0" />
            <span>{t.tabMarketplace}</span>
          </button>

          <button
            onClick={() => setActiveTab("CONTRACTS")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-150 shrink-0 relative ${
              activeTab === "CONTRACTS"
                ? "bg-white text-[#4A5D23] shadow-sm"
                : "text-[#8C8472] hover:text-[#4A5D23]"
            }`}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>{t.tabContracts}</span>
            {contracts.some(c => c.status === "DRAFTING") && (
              <span className="w-2 h-2 rounded-full bg-[#D17B46] absolute top-2 right-2 animate-ping"></span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("NOTIFICATIONS")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-150 shrink-0 relative ${
              activeTab === "NOTIFICATIONS"
                ? "bg-white text-[#4A5D23] shadow-sm"
                : "text-[#8C8472] hover:text-[#4A5D23]"
            }`}
          >
            <Bell className="w-4 h-4 shrink-0" />
            <span>{t.tabNotifications}</span>
            {notifications.some(n => !n.read) && (
              <span className="bg-[#D17B46] text-white text-[9px] font-black w-4.5 h-4.5 rounded-full flex items-center justify-center absolute -top-1 -right-1">
                {notifications.filter(n => !n.read).length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab("PROFILE")}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-150 shrink-0 ${
              activeTab === "PROFILE"
                ? "bg-white text-[#4A5D23] shadow-sm"
                : "text-[#8C8472] hover:text-[#4A5D23]"
            }`}
          >
            <User className="w-4 h-4 shrink-0" />
            <span>{t.tabProfile}</span>
          </button>
        </div>

        {/* --------------------------------TAB CONTENT 1: PREMIUM HUB (DIAGNOSTICS & SUSTAINABILITY LOGISTICS)-------------------------------- */}
        {activeTab === "HUB" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Main Interactive Diagnostic Workspace */}
            <div className="lg:col-span-8 flex flex-col gap-6">
              
              {/* Header Box */}
              <div className="bg-[#4A5D23] rounded-[32px] p-6 sm:p-8 text-white relative overflow-hidden shadow-lg shadow-[#4A5D23]/10">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-white/20 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                      {role === "FARMER" ? "Smart Care Workspace • AI Engine" : "Priority Intelligence Core"}
                    </span>
                    <Coins className="w-5 h-5 text-[#D17B46]" />
                  </div>
                  
                  <h3 className="text-2xl sm:text-3xl font-serif italic mb-2">
                    {role === "FARMER" ? t.premiumHubTitleFarmer : t.premiumHubTitleBuyer}
                  </h3>
                  <p className="text-sm text-white/85 leading-relaxed max-w-xl">
                    {role === "FARMER" ? t.diagnoseSubtitle : t.prioritySubtitle}
                  </p>
                </div>
                {/* Visual Background Pattern */}
                <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-2xl"></div>
              </div>

              {/* FARMER SMART DIAGNOSTICS BOARD */}
              {role === "FARMER" ? (
                <div className="bg-white rounded-3xl p-6 border border-[#E5E1D8] shadow-xs flex flex-col gap-6">
                  
                  {/* Select Samples or upload file */}
                  <div>
                    <h4 className="text-sm font-extrabold text-[#1A2408] uppercase tracking-wider mb-3">
                      {t.selectSample}
                    </h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {SICK_SAMPLE_LEAVES.map((sample) => (
                        <button
                          key={sample.id}
                          onClick={() => {
                            setSelectedLeafSampleId(sample.id);
                            setUploadedImageBase64(""); // clear custom upload preview
                            setCustomCropInput(sample.crop);
                            setDiagnosisResult(null);
                          }}
                          className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                            selectedLeafSampleId === sample.id && !uploadedImageBase64
                              ? "border-[#4A5D23] bg-[#F2F7E9]/80 shadow-xs"
                              : "border-[#E5E1D8] bg-[#F9F8F4] hover:bg-white"
                          }`}
                        >
                          <img
                            src={sample.sampleImage}
                            alt={sample.nameEN}
                            className="w-11 h-11 object-cover rounded-xl border border-[#E5E1D8]"
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-[#1A2408] truncate">
                              {lang === "TH" ? sample.nameTH : sample.nameEN}
                            </p>
                            <span className="text-[10px] text-[#8C8472] uppercase font-bold block">
                              {sample.crop}
                            </span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="text-center text-xs text-[#8C8472] font-semibold flex items-center justify-center gap-2">
                    <span className="h-px bg-[#E5E1D8] flex-1"></span>
                    <span>OR UPLOAD CUSTOM PHOTOS</span>
                    <span className="h-px bg-[#E5E1D8] flex-1"></span>
                  </div>

                  {/* Drag and Drop Upload Image */}
                  <div
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-6 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer relative ${
                      dragActive ? "border-[#4A5D23] bg-[#F2F7E9]" : "border-[#E5E1D8] bg-[#F9F8F4]/50 hover:bg-[#F9F8F4]"
                    }`}
                  >
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUploadChange}
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    
                    {uploadedImageBase64 ? (
                      <div className="flex flex-col items-center gap-2 relative z-10">
                        <img
                          src={uploadedImageBase64}
                          alt="Uploaded crop leaf preview"
                          className="w-24 h-24 object-cover rounded-xl shadow-xs border border-[#E5E1D8]"
                        />
                        <p className="text-xs font-bold text-[#4A5D23]">
                          {lang === "TH" ? "ภาพที่เลือกพร้อมประเมินแล้ว" : "Selected Custom Crop Image Loaded"}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setUploadedImageBase64("");
                          }}
                          className="text-[10px] text-red-600 hover:underline"
                        >
                          {lang === "TH" ? "ลบและเลือกใหม่" : "Remove and select another"}
                        </button>
                      </div>
                    ) : (
                      <>
                        <Upload className="w-8 h-8 text-[#8C8472]" />
                        <p className="text-xs font-extrabold text-[#1A2408]">
                          {t.uploadButton}
                        </p>
                        <p className="text-[10px] text-[#8C8472]">
                          Drag & Drop or click to select camera rolls (JPEG, PNG)
                        </p>
                      </>
                    )}
                  </div>

                  {/* Diagnosis action button */}
                  <div className="flex flex-col sm:flex-row items-center gap-3">
                    <div className="flex-1 w-full">
                      <label className="text-[10px] font-bold text-[#8C8472] uppercase tracking-wider block mb-1">
                        {lang === "TH" ? "พิมพ์ระบุชนิดพืชผลเพิ่มเติม" : "Specify Crop Identity / Text Context"}
                      </label>
                      <input
                        type="text"
                        value={customCropInput}
                        onChange={(e) => setCustomCropInput(e.target.value)}
                        placeholder="e.g. Durian Monthong, Mangosteen"
                        className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs focus:ring-1 focus:ring-[#4A5D23] focus:outline-hidden text-[#1A2408] font-bold"
                      />
                    </div>
                    
                    <button
                      onClick={handleDiagnose}
                      disabled={loadingDiagnosis}
                      className="w-full sm:w-auto mt-4 sm:mt-0 bg-[#D17B46] hover:bg-[#b05d2c] disabled:opacity-60 text-white text-xs font-bold px-6 py-3.5 rounded-2xl flex items-center justify-center gap-2 shadow-md shadow-[#D17B46]/20 transition-all self-end cursor-pointer"
                    >
                      {loadingDiagnosis ? (
                        <>
                          <RotateCw className="w-4 h-4 animate-spin" />
                          <span>{t.analyzingText}</span>
                        </>
                      ) : (
                        <>
                          <Cpu className="w-4 h-4" />
                          <span>{t.diagnoseButton}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Real-time AI Analysis Result Output Panel */}
                  {diagnosisResult && (
                    <div className="border border-[#D1E2C4] bg-[#F2F7E9]/50 rounded-2xl p-5 mt-2 animate-fade-in">
                      <div className="flex justify-between items-center mb-4 border-b border-[#D1E2C4]/60 pb-2">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#4A5D23]"></span>
                          <h5 className="text-sm font-extrabold text-[#1A2408] uppercase tracking-wider">
                            {t.aiSuccess}
                          </h5>
                        </div>
                        <span className="text-[10px] bg-[#4A5D23]/10 text-[#4A5D23] px-2 py-0.5 rounded font-black uppercase">
                          AI Result
                        </span>
                      </div>

                      {/* Diagnosis */}
                      <div className="mb-4 bg-white p-3.5 rounded-xl border border-[#E5E1D8]">
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider mb-1">
                          {lang === "TH" ? "อาการตรวจพบและสรุป" : "Physical Symptoms & Suspected Diagnosis"}
                        </p>
                        <p className="text-xs font-bold text-[#1A2408] leading-relaxed italic">
                          "{diagnosisResult.diagnosis}"
                        </p>
                      </div>

                      {/* Tri-stage advice cards */}
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="bg-white p-3 rounded-xl border border-[#E5E1D8]">
                          <p className="text-[11px] font-black text-[#D17B46] mb-2 uppercase tracking-wide">
                            {t.actionImmediate}
                          </p>
                          <p className="text-[11px] text-[#2D3A14] leading-relaxed whitespace-pre-line">
                            {diagnosisResult.treatment}
                          </p>
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-[#E5E1D8]">
                          <p className="text-[11px] font-black text-[#4A5D23] mb-2 uppercase tracking-wide">
                            {t.actionPrevention}
                          </p>
                          <p className="text-[11px] text-[#2D3A14] leading-relaxed whitespace-pre-line">
                            {diagnosisResult.prevention}
                          </p>
                        </div>

                        <div className="bg-white p-3 rounded-xl border border-[#4A5D23]/30 bg-[#F2F7E9]/40">
                          <p className="text-[11px] font-black text-[#1A2408] mb-2 uppercase tracking-wide flex items-center gap-1">
                            <span>{t.actionMitigation}</span>
                          </p>
                          <p className="text-[11px] text-[#4A5D23] font-medium leading-relaxed whitespace-pre-line mb-2">
                            {diagnosisResult.mitigation}
                          </p>
                          <div className="bg-[#4A5D23] text-white p-2 rounded-lg text-[9px] font-bold">
                            💡 {t.mitigationHighlight}: {lang === "TH" ? "แนะนำติดต่อแปรรูปยะลาสหกรณ์กวนสลัดสูญ" : "Try dynamic discounting down to ฿15/kg to avoid post-harvest waste entirely."}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                </div>
              ) : (
                /* BUYER PRIORITY INTUITIVE INSIGHTS */
                <div className="bg-white rounded-3xl p-6 border border-[#E5E1D8] shadow-xs flex flex-col gap-6">
                  
                  {/* Market yields forecasts */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h4 className="text-sm font-extrabold text-[#1A2408] uppercase tracking-wider">
                        {lang === "TH" ? "การประเมินราคาและสเปกเตอร์อุณหภูมิยะลา" : "Yala Supply Temperature & Humidity Tracking"}
                      </h4>
                      <span className="text-[10px] bg-[#D17B46]/10 text-[#D17B46] px-2 py-0.5 rounded font-black uppercase">
                        Real-time Sensors
                      </span>
                    </div>

                    {/* Sensor indicators */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="bg-[#F9F8F4] p-4 rounded-xl border border-[#E5E1D8]">
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider">Cold Room #4 (Bannang Sata)</p>
                        <p className="text-xl font-bold text-[#4A5D23] mt-1">11.8 °C</p>
                        <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>Optimal for Durian Storage</span>
                        </div>
                      </div>

                      <div className="bg-[#F9F8F4] p-4 rounded-xl border border-[#E5E1D8]">
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider">Transit Truck YL-092 (GPS)</p>
                        <p className="text-xl font-bold text-[#4A5D23] mt-1">13.2 °C</p>
                        <div className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold mt-1">
                          <Check className="w-3.5 h-3.5" />
                          <span>Aircon Humidifier Stable</span>
                        </div>
                      </div>

                      <div className="bg-[#F9F8F4] p-4 rounded-xl border border-[#E5E1D8]">
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider">Moisture levels (Rainfall region)</p>
                        <p className="text-xl font-bold text-[#D17B46] mt-1">89% RH</p>
                        <div className="flex items-center gap-1 text-[10px] text-[#D17B46] font-bold mt-1">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                          <span>High humidity rot caution</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Premium Crop Yield Forecasters (Custom beautiful SVG chart) */}
                  <div>
                    <h4 className="text-xs font-black text-[#1A2408] uppercase tracking-wider mb-2">
                      {lang === "TH" ? "แนวโน้มผลผลิตทุเรียน หมอนทอง และมังคุดยะลา (มิ.ย. - ส.ค.) 2026" : "Expected Yield Volume Forecast (Tonnes/Month • Durian vs Mangosteen)"}
                    </h4>
                    
                    <div className="bg-[#F9F8F4] p-4 rounded-2xl border border-[#E5E1D8]/60">
                      {/* Responsive SVG Chart */}
                      <svg viewBox="0 0 500 120" className="w-full h-auto">
                        {/* Grids */}
                        <line x1="10" y1="20" x2="490" y2="20" stroke="#E5E1D8" strokeDasharray="3,3" />
                        <line x1="10" y1="65" x2="490" y2="65" stroke="#E5E1D8" strokeDasharray="3,3" />
                        <line x1="10" y1="105" x2="490" y2="105" stroke="#E5E1D8" />

                        {/* Durian Line (Green) */}
                        <path
                          d="M 10 95 Q 120 70, 250 30 T 490 15"
                          fill="none"
                          stroke="#4A5D23"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        <circle cx="250" cy="30" r="4.5" fill="#4A5D23" />
                        <text x="250" y="20" className="text-[9px] font-extrabold fill-[#4A5D23]">Durian Peak Season (July)</text>

                        {/* Mangosteen Line (Purple-ish Terracotta) */}
                        <path
                          d="M 10 50 Q 120 40, 250 85 T 490 100"
                          fill="none"
                          stroke="#D17B46"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                        <circle cx="120" cy="40" r="4.5" fill="#D17B46" />
                        <text x="80" y="30" className="text-[9px] font-extrabold fill-[#D17B46]">Mangosteen Rain Peak</text>

                        {/* Labels */}
                        <text x="10" y="116" className="text-[8px] font-bold fill-[#8C8472]">Early Jane</text>
                        <text x="250" y="116" className="text-[8px] font-bold fill-[#8C8472]">Mid July Peak</text>
                        <text x="450" y="116" className="text-[8px] font-bold fill-[#8C8472]">August End</text>
                      </svg>
                      
                      <div className="flex justify-between items-center mt-3 text-[10px] text-[#8C8472] font-semibold">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#4A5D23]"></span>
                          <span>{lang === "TH" ? "ผลผลิตรวมทุเรียนหมอนทอง (คาดการณ์ 1,200 ตัน)" : "Durian Monthong Forecast (1,200t)"}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#D17B46]"></span>
                          <span>{lang === "TH" ? "ผลผลิตรวมมังคุดเกรดส่งออก (คาดการณ์ 800 ตัน)" : "Mangosteen Grade B/C Rain Surplus (800t)"}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Priority benefits info list */}
                  <div className="bg-[#F2F7E9]/50 rounded-2xl p-4 border border-[#D1E2C4] flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#4A5D23] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-extrabold text-[#1A2408]">
                        {lang === "TH" ? "ทำไมต้องใช้บริการช่องทางซื้อขายยะลาระบบพรีเมียม?" : "Why Secure Yala Yields via Priority Escrow?"}
                      </p>
                      <p className="text-[11px] text-[#4A5D23] leading-relaxed mt-1">
                        All prioritised lists run on automated temperature logging. By signing contracts in advance, you ensure immediate transport dispatch, keeping post-harvest regional waste at exactly 0%.
                      </p>
                    </div>
                  </div>

                </div>
              )}
            </div>

            {/* Right Buffer Column: Sustainability Mandate / Report Harvest Surplus */}
            <div className="lg:col-span-4 flex flex-col gap-6">
              
              {/* Sustainability Card */}
              <div className="bg-white rounded-[32px] p-6 border border-[#E5E1D8] shadow-xs flex flex-col justify-between h-full min-h-[420px]">
                <div>
                  <div className="w-10 h-10 bg-[#D17B46]/10 text-[#D17B46] rounded-xl flex items-center justify-center mb-4">
                    <AlertTriangle className="w-6 h-6 animate-pulse" />
                  </div>
                  
                  <h4 className="text-lg font-bold text-[#1A2408] mb-2 leading-snug">
                    {t.haveSurplusTitle}
                  </h4>
                  <p className="text-xs text-[#6B7552] leading-relaxed mb-4 font-medium">
                    {t.haveSurplusDesc}
                  </p>

                  <div className="bg-[#F9F8F4] p-4 rounded-2xl border border-[#E5E1D8] space-y-2 mb-4">
                    <div className="flex justify-between items-center text-[10px] text-[#8C8472] font-semibold uppercase">
                      <span>Yala Reserve System</span>
                      <span className="text-emerald-700 font-extrabold">Active</span>
                    </div>
                    
                    <div className="flex justify-between text-xs font-bold text-[#1A2408]">
                      <span>Bannang Sata Fridge:</span>
                      <span>82% capacity</span>
                    </div>
                    <div className="w-full bg-[#E5E1D8] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#4A5D23] h-full w-[82%] rounded-full"></div>
                    </div>

                    <div className="flex justify-between text-xs font-bold text-[#1A2408] mt-2">
                      <span>Betong Cold Room Reserve:</span>
                      <span>45% capacity</span>
                    </div>
                    <div className="w-full bg-[#E5E1D8] h-1.5 rounded-full overflow-hidden">
                      <div className="bg-[#4A5D23] h-full w-[45%] rounded-full"></div>
                    </div>
                  </div>
                </div>

                <div>
                  <button
                    onClick={() => {
                      setIsSurplusOpen(true);
                      setSurplusAdviceResult(null);
                    }}
                    className="w-full bg-[#1A2408] hover:bg-[#2D3A14] text-white text-xs font-bold py-3.5 rounded-2xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-[#1A2408]/10"
                  >
                    <span>{t.reportSurplusBtn}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

        {/* --------------------------------TAB CONTENT 2: INSTADEAL MARKETPLACE FEED (SHORTS-STYLE VERTICAL CARDS)-------------------------------- */}
        {activeTab === "MARKET" && (
          <div className="flex flex-col gap-6">
            
            {/* Header Area */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-serif italic text-[#1A2408]">
                  {t.marketplaceTitle}
                </h3>
                <p className="text-xs sm:text-sm text-[#8C8472] max-w-xl">
                  {t.marketplaceSubtitle}
                </p>
              </div>

              {role === "FARMER" && (
                <button
                  onClick={() => setIsAddListingOpen(true)}
                  className="bg-[#D17B46] hover:bg-[#b05d2c] text-white text-xs font-bold px-5 py-3 rounded-2xl flex items-center justify-center gap-2 shadow-md shadow-[#D17B46]/20 transition-all cursor-pointer self-start sm:self-auto"
                >
                  <Plus className="w-4 h-4" />
                  <span>{lang === "TH" ? "ลงโพสต์ผลผลิตล่วงหน้า" : "List New Crop Produce"}</span>
                </button>
              )}
            </div>

            {/* Marketplace cards grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {cropListings.map((crop) => (
                <div
                  key={crop.id}
                  className="bg-white rounded-[28px] overflow-hidden border border-[#E5E1D8] shadow-xs flex flex-col justify-between group transition-all hover:shadow-md hover:-translate-y-0.5"
                >
                  
                  {/* Photo with badging */}
                  <div className="relative aspect-square overflow-hidden bg-[#F2F7E9]">
                    <img
                      src={crop.imageFilename}
                      alt={crop.cropName}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>

                    {/* Quality badge of choice */}
                    <span className="absolute top-3 left-3 bg-[#1A2408] text-white text-[9px] font-black uppercase px-2 py-1 rounded-md tracking-wider">
                      {crop.grade}
                    </span>

                    {crop.isSurplusAlert && (
                      <span className="absolute top-3 right-3 bg-[#D17B46] text-white text-[9px] font-black uppercase px-2.5 py-1 rounded-md tracking-wider animate-pulse">
                        ⚠️ {t.surplusBanner}
                      </span>
                    )}

                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end text-white">
                      <span className="text-[10px] font-extrabold flex items-center gap-1 opacity-90">
                        <MapPin className="w-3 h-3 text-[#D17B46]" />
                        <span className="truncate max-w-[150px]">{crop.location.split("(")[0]}</span>
                      </span>
                    </div>
                  </div>

                  {/* Descriptions */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="text-base font-bold text-[#1A2408] line-clamp-1 mb-1">
                        {crop.cropName}
                      </h4>
                      
                      <div className="flex items-center gap-2 mb-3">
                        {/* Farmer mini identity */}
                        <div className="w-5 h-5 bg-[#4A5D23] rounded-full text-[9px] font-bold text-white flex items-center justify-center uppercase">
                          {crop.farmerName[0]}
                        </div>
                        <span className="text-[11px] text-[#6B7552] font-semibold truncate max-w-[120px]">
                          {crop.farmerName.split("(")[0]}
                        </span>
                        <span className="text-[10px] text-emerald-800 font-bold bg-[#F2F7E9] px-1 py-0.2 rounded shrink-0">
                          ⭐ {crop.farmerTrustScore}%
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2 bg-[#F9F8F4] p-2.5 rounded-xl border border-[#E5E1D8]/60 text-[11px] mb-4">
                        <div>
                          <p className="text-[#8C8472] uppercase font-bold text-[9px]">Quantity</p>
                          <p className="font-extrabold text-[#1A2408]">{crop.availableKg.toLocaleString()} {t.kg}</p>
                        </div>
                        <div>
                          <p className="text-[#8C8472] uppercase font-bold text-[9px]">{t.harvestDetails}</p>
                          <p className="font-bold text-[#1A2408]">{crop.harvestDate}</p>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-2 border-t border-[#E5E1D8]/60 mt-auto">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#8C8472]">Price per unit</p>
                        <p className="text-lg font-black text-[#4A5D23]">
                          {t.thb}{crop.pricePerKg} <span className="text-xs font-semibold text-[#8C8472]">/{t.kg}</span>
                        </p>
                      </div>

                      {role === "BUYER" ? (
                        <button
                          onClick={() => handleCreateContractFromFeed(crop)}
                          className="w-9 h-9 rounded-full bg-[#1A2408] hover:bg-[#4A5D23] text-white flex items-center justify-center transition-all cursor-pointer shadow-sm"
                          title="Initialize Smart Contract"
                        >
                          <FileSpreadsheet className="w-4.5 h-4.5" />
                        </button>
                      ) : (
                        <span className="text-[10px] font-bold bg-[#F2EFE9] text-[#8C8472] px-2 py-1.5 rounded-md">
                          {lang === "TH" ? "ลงโพสต์แล้ว" : "Active Listing"}
                        </span>
                      )}
                    </div>

                  </div>

                </div>
              ))}
            </div>

            {/* Custom Empty Condition */}
            {cropListings.length === 0 && (
              <div className="bg-white rounded-3xl p-12 text-center border border-[#E5E1D8]">
                <AlertTriangle className="w-12 h-12 text-[#D17B46] mx-auto mb-3" />
                <p className="text-base font-bold text-[#1A2408]">No active listings found in Yala</p>
                <p className="text-xs text-[#8C8472] mt-1">Please use the toggle above to list some vegetables or durian crops.</p>
              </div>
            )}

          </div>
        )}

        {/* --------------------------------TAB CONTENT 3: ZERO-WASTE DIGITAL SMART ESCROW CONTRACTS-------------------------------- */}
        {activeTab === "CONTRACTS" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Side: Contracts Database */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              <div className="flex justify-between items-center pb-2">
                <div>
                  <h3 className="text-2xl font-serif italic text-[#1A2408]">
                    {t.contractsTitle}
                  </h3>
                  <p className="text-xs text-[#8C8472]">
                    Backed by automated delivery verification and anti-waste escrow lockers safely.
                  </p>
                </div>
              </div>

              {contracts.map((contract) => {
                const stepIdx = ["DRAFTING", "BINDING", "IN_TRANSIT", "DELIVERED_PAYMENT"].indexOf(contract.status);
                
                return (
                  <div
                    key={contract.id}
                    className="bg-white rounded-3xl border border-[#E5E1D8] shadow-xs hover:border-[#4A5D23]/30 transition-all p-5 sm:p-6"
                  >
                    
                    {/* Header line of single contract */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 border-b border-[#E5E1D8]/60 pb-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-lg font-extrabold text-[#1A2408]">
                            {contract.cropName}
                          </span>
                          <span className="text-xs font-bold text-[#8C8472] bg-[#F2EFE9] px-2 py-0.5 rounded">
                            #{contract.id}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B7552] font-semibold mt-0.5">
                          {lang === "TH"
                            ? `เกษตรกร: ${contract.farmerName.split("(")[0]} • ผู้ซื้อ: ${contract.buyerName.split("(")[0]}`
                            : `Farmer: ${contract.farmerName.split("(")[0]} • Buyer: ${contract.buyerName.split("(")[0]}`
                          }
                        </p>
                      </div>

                      <div className="text-right flex flex-col items-end shrink-0">
                        <span className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block">
                          {t.contractValue}
                        </span>
                        <p className="text-lg font-black text-[#4A5D23] leading-none">
                          {t.thb}{contract.totalValue.toLocaleString()}
                        </p>
                      </div>
                    </div>

                    {/* Progress visual path */}
                    <div className="mb-6">
                      <div className="flex justify-between text-[10px] font-black tracking-wider uppercase text-[#8C8472] mb-2.5">
                        <span className={stepIdx >= 0 ? "text-[#4A5D23]" : ""}>{t.stepDrafting}</span>
                        <span className={stepIdx >= 1 ? "text-[#4A5D23]" : ""}>{t.stepBinding}</span>
                        <span className={stepIdx >= 2 ? "text-[#4A5D23]" : ""}>{t.stepInTransit}</span>
                        <span className={stepIdx >= 3 ? "text-[#4A5D23]" : ""}>{t.stepDelivered}</span>
                      </div>

                      {/* State line */}
                      <div className="h-2 w-full bg-[#E5E1D8] rounded-full relative overflow-hidden">
                        <div
                          className="h-full bg-[#4A5D23] rounded-full transition-all duration-300"
                          style={{ width: `${(stepIdx / 3) * 100}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Details metadata */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-[#F9F8F4] p-4 rounded-2xl border border-[#E5E1D8]/60 text-xs mb-4">
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] mb-1">Transit Route</p>
                        <p className="font-bold text-[#1A2408] truncate">{contract.origin.split(",")[0]} ➔ {contract.destination.split(",")[0]}</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] mb-1">Volume Quantity</p>
                        <p className="font-extrabold text-[#1A2408]">{contract.quantityKg.toLocaleString()} {t.kg} ({contract.grade})</p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase font-bold text-[#8C8472] mb-1">Moisture Buffer Code</p>
                        <p className="font-bold text-emerald-800 flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Dynamic Escrow</span>
                        </p>
                      </div>
                    </div>

                    {contract.notes && (
                      <p className="text-[11px] text-[#6B7552] italic mb-4 bg-[#F2F7E9]/50 p-2 py-1.5 rounded-md">
                        📝 {contract.notes}
                      </p>
                    )}

                    {/* Operational triggers */}
                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                      
                      {/* Signatures check */}
                      <div className="flex items-center gap-3.5 text-[11px]">
                        <span className="font-bold text-[#8C8472]">{t.contractStateLabel}:</span>
                        <div className="flex items-center gap-1.5">
                          <span className={`inline-block w-2.5 h-2.5 rounded-full ${contract.signedByFarmer ? "bg-[#4A5D23]" : "bg-red-400"}`}></span>
                          <span className="font-semibold">{lang === "TH" ? "เกษตรกรลงชื่อ" : "Farmer Signature"}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <span className={`inline-block w-2.5 h-2.5 rounded-full ${contract.signedByBuyer ? "bg-[#4A5D23]" : "bg-red-400"}`}></span>
                          <span className="font-semibold">{lang === "TH" ? "ผู้ส่งออกลงชื่อ" : "Buyer Signature"}</span>
                        </div>
                      </div>

                      {/* Interactive Buttons */}
                      <div className="flex gap-2 w-full sm:w-auto">
                        
                        {/* Negotiation Helper Toggle */}
                        <button
                          onClick={() => {
                            setActiveNegotiateContractId(contract.id);
                            setIsChatOpen(true);
                            setChatMessages([
                              {
                                role: "model",
                                content: lang === "TH"
                                  ? `วิเคราะห์หน้าสัญญา #${contract.id} (${contract.cropName}) เรียบร้อยแล้วครับ! ด้วยแต้มความน่าเชื่อถือที่สะสมมา ระบบแนะนำผู้ซื้อให้คงราคาไว้ที่ ฿${contract.pricePerKgCode} เพื่อความโปร่งใสและเลี่ยงภาระหลังฤดูฝนตก มีอะไรให้ร่วมเขียนเงื่อนไขเพิ่มไหมครับ?`
                                  : `Analyzed layout terms for contract #${contract.id} (${contract.cropName}). Based on Yala moisture sensors, we highly suggest locking in standard delivery on ${contract.deliveryDate}. How can AgriPulse AI support layout terms rewriting?`
                              }
                            ]);
                          }}
                          className="px-3.5 py-2 bg-[#F2EFE9] hover:bg-[#E5E1D8] text-[#2D3A14] text-[11px] font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <Cpu className="w-3.5 h-3.5" />
                          <span>{lang === "TH" ? "วิเคราะห์สัญญา" : "Analyze terms with AI"}</span>
                        </button>

                        {/* Sign Term Action */}
                        {((role === "FARMER" && !contract.signedByFarmer) || (role === "BUYER" && !contract.signedByBuyer)) && (
                          <button
                            onClick={() => handleSignContract(contract.id, role)}
                            className="flex-1 sm:flex-none px-4 py-2 bg-[#D17B46] hover:bg-[#b05d2c] text-white text-[11px] font-bold rounded-xl flex items-center justify-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>{t.contractTermSign}</span>
                          </button>
                        )}

                        {/* Force advance state (simulate physical progression) */}
                        {contract.signedByFarmer && contract.signedByBuyer && contract.status !== "DELIVERED_PAYMENT" && (
                          <button
                            onClick={() => handleProgressContract(contract.id)}
                            className="flex-1 sm:flex-none px-4 py-2 bg-[#4A5D23] hover:bg-[#2D3A14] text-white text-[11px] font-bold rounded-xl flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                          >
                            <Workflow className="w-3.5 h-3.5" />
                            <span>
                              {contract.status === "BINDING" ? (lang === "TH" ? "กดเริ่มการขนรถ" : "Manifest Transport Dispatch") : ""}
                              {contract.status === "IN_TRANSIT" ? t.triggerPayment : ""}
                            </span>
                          </button>
                        )}

                        {contract.status === "DELIVERED_PAYMENT" && (
                          <span className="bg-[#F2F7E9] text-[#4A5D23] text-[11px] font-extrabold px-3 py-2 rounded-xl flex items-center gap-1 border border-[#D1E2C4]">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#4A5D23]" />
                            <span>{t.statusDelivered}</span>
                          </span>
                        )}

                      </div>

                    </div>

                  </div>
                );
              })}

            </div>

            {/* Right Side: Contract Partner Telemetry & AI Negotiation Assistance Chat */}
            <div className="lg:col-span-4 flex flex-col gap-6">

              {isChatOpen ? (
                /* Interactive Contract Negotiation Copilot Chat Workspace */
                <div className="bg-white rounded-[32px] border border-[#E5E1D8] shadow-xs flex flex-col h-[520px] overflow-hidden">
                  
                  {/* Capstone Header */}
                  <div className="bg-[#1A2408] text-white p-4 flex justify-between items-center shrink-0">
                    <div>
                      <h4 className="text-sm font-bold flex items-center gap-1.5">
                        <Cpu className="w-4 h-4 text-[#D17B46]" />
                        <span>AgriPulse Contract Copilot</span>
                      </h4>
                      <p className="text-[10px] text-white/70">
                        {lang === "TH" ? `สนับสนุนหน้าสัญญา #${activeNegotiateContractId}` : `Advising Contract #${activeNegotiateContractId}`}
                      </p>
                    </div>
                    <button
                      onClick={() => setIsChatOpen(false)}
                      className="text-white/60 hover:text-white text-xs font-black"
                    >
                      ✕
                    </button>
                  </div>

                  {/* Messages dynamic box */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#F9F8F4]">
                    {chatMessages.map((msg, i) => (
                      <div
                        key={i}
                        className={`flex flex-col max-w-[85%] ${
                          msg.role === "user" ? "ml-auto items-end" : "mr-auto items-start"
                        }`}
                      >
                        <div
                          className={`p-3 rounded-2xl text-xs leading-relaxed ${
                            msg.role === "user"
                              ? "bg-[#D17B46] text-white rounded-tr-none"
                              : "bg-white text-[#2D3A14] border border-[#E5E1D8] rounded-tl-none shadow-xs"
                          }`}
                        >
                          {msg.content}
                        </div>
                        <span className="text-[8px] text-[#8C8472] mt-0.5 px-1 font-semibold">
                          {msg.role === "user" ? "You" : "AgriPulse Engine AI"}
                        </span>
                      </div>
                    ))}

                    {loadingChat && (
                      <div className="flex items-center gap-2 mr-auto bg-white border border-[#E5E1D8] px-3.5 py-2.5 rounded-2xl">
                        <RotateCw className="w-3.5 h-3.5 text-[#4A5D23] animate-spin" />
                        <span className="text-[10px] text-[#8C8472] font-semibold">
                          Drafting sustainable suggestions...
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Typing Form bar */}
                  <form
                    onSubmit={handleSendChatMessage}
                    className="p-3 border-t border-[#E5E1D8] bg-white flex gap-2 shrink-0"
                  >
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      placeholder={lang === "TH" ? "สอบถามข้อเสนอหรือขอคำปรารภความปลอดภัยเพิ่มเติม..." : "Draft custom contract clauses..."}
                      className="flex-1 bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs focus:outline-hidden focus:ring-1 focus:ring-[#4A5D23] text-[#1A2408]"
                    />
                    <button
                      type="submit"
                      disabled={loadingChat || !chatInput.trim()}
                      className="bg-[#4A5D23] text-white p-2.5 rounded-xl hover:bg-[#2D3A14] transition-all cursor-pointer disabled:opacity-50"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </form>

                </div>
              ) : (
                /* Alternate placeholder panel */
                <div className="bg-gradient-to-br from-[#4A5D23] to-[#2D3A14] text-white rounded-[32px] p-6 flex flex-col justify-between h-full min-h-[350px]">
                  <div>
                    <Cpu className="w-10 h-10 text-[#D17B46] mb-4" />
                    <h4 className="text-xl font-serif italic mb-2">Smart Escrow Guidelines</h4>
                    <p className="text-xs text-white/80 leading-relaxed mb-4">
                      Every single smart contract requires dual authentication signature. Escrow collateral is automatically released to regional agriculture cooperative processors if transit logs show critical moisture peaks, ensuring 100% farmers insurance payouts.
                    </p>
                  </div>

                  <div className="bg-black/20 p-3 rounded-2xl border border-white/10 text-[11px]">
                    <p className="font-bold mb-1">💡 Anti-Waste Safety Protocol:</p>
                    <p className="opacity-90">
                      We monitor humidity and temperature factors along the transport pathway. If shipment delays exceed 12 hours, surplus is automatically routed to cold reserves.
                    </p>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

        {/* --------------------------------TAB CONTENT 4: NOTIFICATIONS PANELS & ALERTS-------------------------------- */}
        {activeTab === "NOTIFICATIONS" && (
          <div className="max-w-3xl mx-auto w-full bg-white rounded-3xl border border-[#E5E1D8] p-6 shadow-xs">
            <div className="flex justify-between items-center border-b border-[#E5E1D8]/60 pb-4 mb-4">
              <div>
                <h3 className="text-xl font-bold text-[#1A2408]">
                  {lang === "TH" ? "ศูนย์แจ้งเตือนแบบเรียลไทม์" : "AgriPulse Notification Center"}
                </h3>
                <p className="text-xs text-[#8C8472] mt-0.5">
                  Critical updates on Yala climate sensor trackers and contract signatures.
                </p>
              </div>

              {notifications.some(n => !n.read) && (
                <button
                  onClick={handleMarkAllNotificationsRead}
                  className="text-xs text-[#4A5D23] hover:underline font-bold"
                >
                  {t.markAllRead}
                </button>
              )}
            </div>

            <div className="space-y-3">
              {notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => toggleReadNotification(notif.id)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    notif.read ? "bg-white border-[#E5E1D8]/60 opacity-75" : "bg-[#F2F7E9]/60 border-[#D1E2C4]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 p-1.5 rounded-lg shrink-0 ${
                        notif.type === "ALERT" ? "bg-amber-100 text-[#D17B46]" :
                        notif.type === "DEMAND" ? "bg-purple-100 text-purple-700" : "bg-emerald-100 text-[#4A5D23]"
                      }`}>
                        {notif.type === "ALERT" ? <AlertTriangle className="w-4 h-4" /> :
                         notif.type === "DEMAND" ? <TrendingUp className="w-4 h-4" /> : <Bell className="w-4 h-4" />}
                      </div>

                      <div>
                        <h4 className="text-xs font-bold text-[#1A2408]">
                          {lang === "TH" ? notif.titleTH : notif.titleEN}
                        </h4>
                        <p className="text-xs text-[#6B7552] leading-relaxed mt-1">
                          {lang === "TH" ? notif.messageTH : notif.messageEN}
                        </p>
                        <span className="text-[10px] text-[#8C8472] font-semibold uppercase mt-2 block">
                          ⏱️ {notif.timestamp}
                        </span>
                      </div>
                    </div>

                    {!notif.read && (
                      <span className="w-2 h-2 rounded-full bg-[#D17B46] shrink-0 mt-2"></span>
                    )}
                  </div>
                </div>
              ))}

              {notifications.length === 0 && (
                <div className="text-center py-10">
                  <Bell className="w-10 h-10 text-[#8C8472] mx-auto mb-2 opacity-50" />
                  <p className="text-xs font-bold text-[#8C8472]">{t.noNotifications}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* --------------------------------TAB CONTENT 5: DETAILED PROFILE PERSISTENCY & ACCESS SETTINGS-------------------------------- */}
        {activeTab === "PROFILE" && (
          <div className="max-w-3xl mx-auto w-full bg-white rounded-3xl border border-[#E5E1D8] p-6 sm:p-8 shadow-xs">
            
            <div className="text-center pb-6 mb-6 border-b border-[#E5E1D8]/60">
              <div className="w-20 h-20 bg-gradient-to-br from-[#8C9B6A] to-[#4A5D23] text-white rounded-3xl mx-auto flex items-center justify-center text-3xl font-extrabold shadow-sm mb-4">
                {activeProfile.name[0]}
              </div>
              <h3 className="text-2xl font-serif italic text-[#1A2408]">
                {activeProfile.name}
              </h3>
              <p className="text-xs text-[#6B7552] uppercase tracking-wider font-extrabold mt-1">
                {role === "FARMER" ? "Sustainable Producer Portfolio" : "Verified Fruit Exporter Corporation"}
              </p>
            </div>

            <div className="space-y-6">
              
              {/* Detailed specs */}
              <div>
                <h4 className="text-xs font-black text-[#1A2408] uppercase tracking-wider mb-3">
                  Account Registration Information
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="bg-[#F9F8F4] p-3 rounded-xl border border-[#E5E1D8]/60">
                    <p className="text-[10px] text-[#8C8472] uppercase font-bold">Role Status</p>
                    <p className="font-bold text-[#1A2408] mt-0.5">{role === "FARMER" ? "Registered Farmer" : "Corporate Importer"}</p>
                  </div>

                  <div className="bg-[#F9F8F4] p-3 rounded-xl border border-[#E5E1D8]/60">
                    <p className="text-[10px] text-[#8C8472] uppercase font-bold">Enterprise Firm</p>
                    <p className="font-bold text-[#1A2408] mt-0.5">{activeProfile.farmNameOrEnterprise}</p>
                  </div>

                  <div className="bg-[#F9F8F4] p-3 rounded-xl border border-[#E5E1D8]/60">
                    <p className="text-[10px] text-[#8C8472] uppercase font-bold">Contact Hotline</p>
                    <p className="font-bold text-[#1A2408] mt-0.5">{activeProfile.phone}</p>
                  </div>

                  <div className="bg-[#F9F8F4] p-3 rounded-xl border border-[#E5E1D8]/60">
                    <p className="text-[10px] text-[#8C8472] uppercase font-bold">Operations Base</p>
                    <p className="font-bold text-[#1A2408] mt-0.5">{activeProfile.location}</p>
                  </div>
                </div>
              </div>

              {/* Simulation Configuration tool */}
              <div className="border border-[#D1E2C4] bg-[#F2F7E9]/50 p-5 rounded-2xl">
                <h4 className="text-xs font-black text-[#4A5D23] uppercase tracking-wider mb-2">
                  Simulation Control Room
                </h4>
                <p className="text-[11px] text-[#4A5D23] leading-relaxed mb-4">
                  Easily switch views or adjust mock settings to simulate various farm scenarios:
                </p>

                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex-1 min-w-[200px]">
                    <label className="text-[9px] uppercase font-bold text-[#8C8472] block mb-1">
                      Set simulated Trust Score %
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="range"
                        min="70"
                        max="100"
                        value={activeProfile.trustScore}
                        onChange={(e) => {
                          const val = Number(e.target.value);
                          if (role === "FARMER") {
                            setFarmerProfile(p => ({ ...p, trustScore: val }));
                          } else {
                            setBuyerProfile(p => ({ ...p, trustScore: val }));
                          }
                        }}
                        className="flex-1"
                      />
                      <span className="text-xs font-bold text-[#1A2408] w-8">
                        {activeProfile.trustScore}%
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setRole(role === "FARMER" ? "BUYER" : "FARMER");
                    }}
                    className="bg-[#4A5D23] hover:bg-[#2D3A14] text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-2 cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>{t.changeRolePrompt}</span>
                  </button>
                </div>
              </div>

              {/* Zero-Waste Initiative statistics */}
              <div>
                <h4 className="text-xs font-black text-[#1A2408] uppercase tracking-wider mb-2">
                  {t.mockUserStats}
                </h4>
                <p className="text-[11px] text-[#6B7552]">
                  AgriPulse tracks all cargo transports and automated storage allocations. All metric certificates are signed and verified on cloud databases automatically.
                </p>
              </div>

            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="mt-auto bg-white border-t border-[#E5E1D8] py-8 text-center text-xs text-[#8C8472] shrink-0">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Sprout className="w-4 h-4 text-[#4A5D23]" />
            <span className="font-extrabold text-[#1A2408]">AgriPulse AI v2.4</span>
            <span className="text-[10px] text-[#8C8472] font-semibold">• Yala Sustainable Green Economy Project</span>
          </div>
          <p className="font-semibold text-[11px] text-[#8C8472]">
            © {new Date().getFullYear()} AgriPulse Network. All legal escrow agreements binding under Royal Thai Co-ops Registry.
          </p>
        </div>
      </footer>

      {/* --------------------------------MODAL A: REPORT HARVEST SURPLUS (SUSTAINABILITY ACTION)-------------------------------- */}
      {isSurplusOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[32px] border border-[#E5E1D8] shadow-2xl max-w-lg w-full overflow-hidden flex flex-col max-h-[90vh]">
            
            {/* Header */}
            <div className="bg-[#4A5D23] text-white p-5 sm:p-6 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-[#D17B46] shrink-0 animate-bounce" />
                <h4 className="text-base sm:text-lg font-serif italic">
                  {t.reportPopTitle}
                </h4>
              </div>
              <button
                onClick={() => setIsSurplusOpen(false)}
                className="text-white/60 hover:text-white text-xs font-black"
              >
                ✕
              </button>
            </div>

            {/* Form & response scrolling area */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-4">
              
              <form onSubmit={handleOptimizeSurplus} className="space-y-3.5">
                
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-[#8C8472] uppercase tracking-wider block mb-1">
                      {t.surplusCropName}
                    </label>
                    <input
                      type="text"
                      value={surplusCropName}
                      onChange={(e) => setSurplusCropName(e.target.value)}
                      className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                      required
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#8C8472] uppercase tracking-wider block mb-1">
                      {t.surplusQty}
                    </label>
                    <input
                      type="number"
                      value={surplusQty}
                      onChange={(e) => setSurplusQty(Number(e.target.value))}
                      className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-[#8C8472] uppercase tracking-wider block mb-1">
                      {t.surplusGrade}
                    </label>
                    <select
                      value={surplusGrade}
                      onChange={(e) => setSurplusGrade(e.target.value as any)}
                      className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                    >
                      <option value="Grade A">Grade A</option>
                      <option value="Grade B">Grade B</option>
                      <option value="Grade C">Grade C</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-[#8C8472] uppercase tracking-wider block mb-1">
                      {t.surplusReason}
                    </label>
                    <input
                      type="text"
                      value={surplusReason}
                      onChange={(e) => setSurplusReason(e.target.value)}
                      placeholder={t.surplusReasonPlaceholder}
                      className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                      required
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loadingSurplusAdvice}
                  className="w-full bg-[#D17B46] hover:bg-[#b05d2c] disabled:opacity-50 text-white text-xs font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 transition-all cursor-pointer shadow-sm"
                >
                  {loadingSurplusAdvice ? (
                    <>
                      <RotateCw className="w-4 h-4 animate-spin" />
                      <span>{t.optimizingText}</span>
                    </>
                  ) : (
                    <>
                      <Cpu className="w-4 h-4" />
                      <span>{t.optimizeBtn}</span>
                    </>
                  )}
                </button>

              </form>

              {/* Dynamic Surplus Advice Output from Server */}
              {surplusAdviceResult && (
                <div className="border border-[#D1E2C4] bg-[#F2F7E9]/60 rounded-2xl p-4 sm:p-5 mt-4 space-y-4 animate-fade-in">
                  <div className="border-b border-[#D1E2C4]/60 pb-1.5">
                    <span className="text-[10px] bg-[#4A5D23]/10 text-[#4A5D23] px-2 py-0.5 rounded font-black uppercase">
                      Optimizer output
                    </span>
                    <p className="text-xs text-[#2D3A14] font-semibold mt-1 leading-relaxed">
                      "{surplusAdviceResult.summary}"
                    </p>
                  </div>

                  <div className="space-y-3">
                    {surplusAdviceResult.options.map((option: any, index: number) => (
                      <div key={index} className="bg-white p-3.5 rounded-xl border border-[#E5E1D8] space-y-1">
                        <div className="flex justify-between items-start gap-2">
                          <h5 className="text-xs font-extrabold text-[#1A2408]">
                            {option.title}
                          </h5>
                          <span className="text-[9px] bg-[#D17B46]/15 text-[#D17B46] px-2 py-0.5 rounded font-black uppercase shrink-0">
                            {option.badge}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B7552] leading-relaxed">
                          {option.description}
                        </p>
                        
                        <div className="pt-2 flex justify-end">
                          <button
                            onClick={() => {
                              // Auto implement this choice
                              setIsSurplusOpen(false);
                              triggerNotification(
                                `Action Applied: ${option.title}`,
                                `เริ่มดำเนินการแล้วภารกิจ: ${option.title}`,
                                `AgriPulse system has automated logistics triggers safely.`,
                                `เจ้าหน้าที่สหกรณ์ยะลาเตรียมพร้อมติดต่อกลับท่านเพื่อประสานงานตามตัวช่วยข้อนี้ทันที`
                              );
                            }}
                            className="bg-[#4A5D23] hover:bg-[#2D3A14] text-white text-[10px] font-bold px-3 py-1.5 rounded-lg cursor-pointer"
                          >
                            {option.action}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Bottom Footer block */}
            <div className="bg-[#F9F8F4] p-4 text-center border-t border-[#E5E1D8] shrink-0">
              <span className="text-[10px] text-[#8C8472] font-semibold">
                * Safe-fail sustainability measures authorized under Bannang Sata Zero-Waste Act.
              </span>
            </div>

          </div>
        </div>
      )}

      {/* --------------------------------MODAL B: ADD NEW LISTING MOUNT FOR FARMER-------------------------------- */}
      {isAddListingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
          <div className="bg-white rounded-[32px] border border-[#E5E1D8] shadow-2xl max-w-md w-full overflow-hidden flex flex-col">
            
            <div className="bg-[#4A5D23] text-white p-5 flex justify-between items-center">
              <h4 className="text-base font-bold">
                {lang === "TH" ? "ลงประกาศผลผลิตขายส่ง" : "Add Wholesale Fruit Listing"}
              </h4>
              <button
                onClick={() => setIsAddListingOpen(false)}
                className="text-white/60 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAddCustomListing} className="p-6 space-y-4">
              
              <div>
                <label className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block mb-1">
                  Crop Fruit Name (TH or EN)
                </label>
                <input
                  type="text"
                  value={newCropName}
                  onChange={(e) => setNewCropName(e.target.value)}
                  placeholder="e.g. Monthong Durian Grade A Grade Premium"
                  className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block mb-1">
                    Quality Selection Grade
                  </label>
                  <select
                    value={newCropGrade}
                    onChange={(e) => setNewCropGrade(e.target.value as any)}
                    className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                  >
                    <option value="Grade A">Grade A</option>
                    <option value="Grade B">Grade B</option>
                    <option value="Grade C">Grade C</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block mb-1">
                    Simulated Color Accent
                  </label>
                  <select
                    value={newCropTheme}
                    onChange={(e) => setNewCropTheme(e.target.value)}
                    className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                  >
                    <option value="from-emerald-500 to-teal-700">Durian Green</option>
                    <option value="from-purple-600 to-indigo-900">Mangosteen Purple</option>
                    <option value="from-red-500 to-orange-700">Rambutan Red</option>
                    <option value="from-amber-500 to-orange-600">Orange Yellow</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block mb-1">
                    Desired Price (THB/kg)
                  </label>
                  <input
                    type="number"
                    value={newCropPrice}
                    onChange={(e) => setNewCropPrice(Number(e.target.value))}
                    className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                    required
                  />
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block mb-1">
                    Quantity Available (kg)
                  </label>
                  <input
                    type="number"
                    value={newCropVolume}
                    onChange={(e) => setNewCropVolume(Number(e.target.value))}
                    className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] uppercase font-bold text-[#8C8472] tracking-wider block mb-1">
                  Cooperative Region Yard Origin
                </label>
                <input
                  type="text"
                  value={newCropLocation}
                  onChange={(e) => setNewCropLocation(e.target.value)}
                  className="w-full bg-[#F9F8F4] border border-[#E5E1D8] rounded-xl px-3 py-2 text-xs font-semibold focus:outline-hidden text-[#1A2408]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D17B46] text-white text-xs font-bold py-3 rounded-xl hover:bg-[#b05d2c] transition-all cursor-pointer shadow-sm"
              >
                {lang === "TH" ? "ยืนยันการเพิ่มโพสต์" : "Confirm Listing Posting"}
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
