export type Role = "FARMER" | "BUYER";
export type Language = "EN" | "TH";

export interface UserProfile {
  name: string;
  role: Role;
  location: string;
  trustScore: number; // 0 to 100
  phone: string;
  verified: boolean;
  farmNameOrEnterprise: string;
  completedContractsCount: number;
}

export type ContractStatus = "DRAFTING" | "BINDING" | "IN_TRANSIT" | "DELIVERED_PAYMENT";

export interface SmartContract {
  id: string;
  cropName: string;
  quantityKg: number;
  grade: "Grade A" | "Grade B" | "Grade C";
  pricePerKgCode: number;
  totalValue: number;
  farmerName: string;
  buyerName: string;
  origin: string;
  destination: string;
  status: ContractStatus;
  deliveryDate: string;
  wasteReductionBadge: boolean;
  notes?: string;
  signedByFarmer: boolean;
  signedByBuyer: boolean;
  autoPaymentTriggered: boolean;
  history: {
    status: ContractStatus;
    timestamp: string;
    description: string;
  }[];
}

export interface CropListing {
  id: string;
  cropName: string;
  grade: "Grade A" | "Grade B" | "Grade C";
  pricePerKg: number;
  availableKg: number;
  farmerName: string;
  farmerTrustScore: number;
  location: string;
  isSurplusAlert: boolean;
  imageFilename: string;
  colorTheme: string; // Tailwind class
  harvestDate: string;
}

export interface NotificationItem {
  id: string;
  titleEN: string;
  titleTH: string;
  messageEN: string;
  messageTH: string;
  type: "CONTRACT" | "DEMAND" | "SYSTEM" | "ALERT";
  timestamp: string;
  read: boolean;
}

export interface SmartCareAnalysis {
  diagnosis: string;
  treatment: string;
  prevention: string;
  mitigation: string;
}
