import { ShieldCheck, ArrowLeftRight, TrendingUp, PiggyBank, Zap, FileCheck2, Percent, Sparkles, Clock, Layers, Building2, Globe, Wallet, Repeat, CheckCircle2 } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Feature = {
  icon: LucideIcon;
  label: string;
};

export type UseCase = {
  id: string;
  title: string;
  description: string;
  features: Feature[];
};

export const useCases: UseCase[] = [
  {
    id: "payments",
    title: "Payment platforms",
    description:
      "Develop smart payments solutions for any use case, powered by our dedicated safeguarding accounts and payment rails.",
    features: [
      {
        icon: ShieldCheck,
        label: "Fully compliant",
      },
      {
        icon: ArrowLeftRight,
        label: "Flexible accounts",
      },
      {
        icon: TrendingUp,
        label: "Competitive interest rates",
      },
    ],
  },

  {
    id: "wealth",
    title: "Wealth and savings apps",
    description:
      "Fix your reconciliation and increase customer retention with our embedded bank accounts and competitive interest rates.",
    features: [
        { icon: PiggyBank,
         label: "Increased share-of-wallet" 
        },
      { 
        icon: Zap, 
        label: "Instant reconciliation" 
    },
      { 
        icon: FileCheck2, 
        label: "CASS compliant" 
    },],
  },

  {
    id: "lending",
    title: "Lending",
    description:
      "Streamline loan repayments and seamlessly take care of reporting and compliance with our embedded bank accounts.",
    features: [
        { icon: Percent, label: "Earn interest or commission" },
      { icon: Zap, label: "Open new accounts instantly" },
      { icon: Sparkles, label: "Own your customer experience" },
    ],
  },

  {
    id: "proptech",
    title: "Proptech solutions",
    description:
      "Empower your clients with dedicated CMP compliant accounts, fast onboarding and easy reconciliation.",
    features: [
        { icon: Clock, label: "Fast account opening" },
      { icon: Layers, label: "Streamlined reconciliation" },
      { icon: Building2, label: "CMP compliant" },
    ],
  },

  {
    id: "fx",
    title: "FX and remittance",
    description:
      "Power cross-border payments, remittances, FX and savings with our dedicated FSCS protected bank accounts.",
    features: [
      { icon: Zap, label: "Fast deployment" },
      { icon: Globe, label: "Improved customer experience" },
      { icon: ShieldCheck, label: "Safe and compliant" },
        
    ],
  },

  {
    id: "payroll",
    title: "Employee wellbeing",
    description:
      "Expand your employee benefits offering with our embedded savings accounts and stay on-top of compliance with safeguarding.",
    features: [   
      { icon: Wallet, label: "Increased share of wallet" },
      { icon: Repeat, label: "Seamless user journeys" },
      { icon: CheckCircle2, label: "Fast integration" },
    ],
  },
];





export const visuals=[
    {
        id:"payments",
        image:"/payment_platforms.webp",
        color:"#06B6D4"
    },
    {
        id:"wealth",
        image:"/wealth.webp",
        color:"#06B6D4"
    },
    {
        id:"lending",
        image:"/lending.webp",
        color:"#06B6D4"
    },
    {
        id:"proptech",
        image:"/wealth.webp",
        color:"#06B6D4"
    },
    {
        id:"fx",
        image:"/developers.webp",
        color:"#06B6D4"
    },
    {
        id:"employees",
        image:"/employee.webp",
        color:"#06B6D4"
    },
]



export const uicardsdata = [
  {
    id: "payments",
    company: "ACME WALLET",
    customer: "CUSTOMER #4201",
    badge: "SAFEGUARDING ACCOUNT",
    balance: {
      label: "Available balance",
      amount: "£142,800.55",
    },
    details: [
      {
        label: "Sort code",
        value: "04-09-20",
      },
      {
        label: "Account number",
        value: "12847391",
      },
      {
        label: "Model",
        value: "Dedicated",
      },
      {
        label: "Regulation",
        value: "EMD / PSR",
      },
    ],
    activities: [
      {
        name: "J. Thornton",
        type: "Inbound FPS",
        amount: "+£2,400",
      },
      {
        name: "Supplier Co.",
        type: "Outbound FPS",
        amount: "-£850",
      },
      {
        name: "M. Oakhampton",
        type: "Inbound FPS",
        amount: "+£1,200",
      },
      {
        name: "Subscription",
        type: "Outbound FPS",
        amount: "-£25.40",
      },
    ],
  },

  {
    id: "wealth",
    company: "HOUSE DEPOSIT",
    customer: "CUSTOMER #2801",
    badge: "SAVINGS",
    balance: {
      label: "Portfolio value",
      amount: "£34,520.00",
    },
    details: [
      {
        label: "Interest (AER)",
        value: "5.50%",
      },
      {
        label: "Int earned",
        value: "£1,489.60",
      },
      {
        label: "Acc Type",
        value: "Easy access",
      },
      {
        label: "Protection",
        value: "£75,000",
      },
    ],
    activities: [
      {
        name: "Monthly deposit",
        type: "Standing order",
        amount: "+£500.50",
      },
      {
        name: "Interest payout",
        type: "Monthly AER",
        amount: "+£136.20",
      },

    ],
  },

  {
    id: "lending",
    company: "CAR LOAN",
    customer: "#7412",
    badge: "LOAN ACCOUNT",
    balance: {
      label: "OUTSTANDING BALANCE",
      amount: "£18,240.00",
    },
    details: [
      {
        label: "APR",
        value: "6.9%",
      },
      {
        label: "Term",
        value: "36 months",
      },
      {
        label: "Monthly",
        value: "£562.40",
      },
      {
        label: "Repaid",
        value: "24 of 36",
      },
    ],
    activities: [
      {
        name: "Direct debit",
        type: "Nov repayment",
        amount: "+£562.40",
      },
      {
        name: "Direct debit",
        type: "Oct repayment",
        amount: "+£562.40",
      },
    ],
  },

  {
    id: "proptech",
    company: "OAKRIDGE LETTINGS",
    customer: "TENANCY #1094",
    badge: "CMP CLIENT ACCOUNT",
    balance: {
      label: "Held client funds",
      amount: "£86,450.00",
    },
    details: [
      {
        label: "Sort code",
        value: "04-09-20",
      },
      {
        label: "Account number",
        value: "39104822",
      },
      {
        label: "Protection",
        value: "CMP",
      },
      {
        label: "Reconciliation",
        value: "Automated",
      },
    ],
    activities: [
      {
        name: "Apt 4B Rent",
        type: "Inbound FPS",
        amount: "+£2,450.00",
      },
      {
        name: "Landlord Payout",
        type: "Outbound FPS",
        amount: "-£1,850.00",
      },
      {
        name: "Deposit Escrow",
        type: "Segregated",
        amount: "+£2,100.00",
      },
    ],
  },

  {
    id: "fx",
    company: "MERIDIAN FX",
    customer: "CORRIDOR GBP → EUR",
    badge: "OPERATIONAL ACCOUNT",
    balance: {
      label: "Settlement pool",
      amount: "£219,340.00",
    },
    details: [
      {
        label: "Rails",
        value: "FPS / CHAPS",
      },
      {
        label: "Live FX rate",
        value: "1.1742",
      },
      {
        label: "Settlement",
        value: "Instant",
      },
      {
        label: "Protection",
        value: "FSCS",
      },
    ],
    activities: [
      {
        name: "GBP Liquidity Pool",
        type: "Inbound CHAPS",
        amount: "+£50,000.00",
      },
      {
        name: "Batch Remittance #18",
        type: "Outbound FPS",
        amount: "-£12,480.00",
      },
      {
        name: "H. Al-Mansoor",
        type: "Inbound FPS",
        amount: "+£3,200.00",
      },
    ],
  },

  {
    id: "employees",
    company: "WORKPERK SAVE",
    customer: "EMPLOYEE #8830",
    badge: "EMBEDDED SAVINGS",
    balance: {
      label: "Workplace pot",
      amount: "£6,840.00",
    },
    details: [
      {
        label: "Interest (AER)",
        value: "5.25%",
      },
      {
        label: "Employer match",
        value: "+£100/mo",
      },
      {
        label: "Model",
        value: "Safeguarded",
      },
      {
        label: "Withdrawal",
        value: "Instant",
      },
    ],
    activities: [
      {
        name: "Salary Deduction",
        type: "Payroll split",
        amount: "+£250.00",
      },
      {
        name: "Employer Match",
        type: "Benefit top-up",
        amount: "+£100.00",
      },
      {
        name: "Monthly Interest",
        type: "Credited",
        amount: "+£29.45",
      },
    ],
  },
];