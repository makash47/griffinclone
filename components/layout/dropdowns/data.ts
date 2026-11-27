
import {
  Building2,
  Wallet,
  ChartNoAxesCombined,
  ShieldCheck,
  Users,
  Eye,
  ArrowLeftRight,
  WalletCards,
  House,
  HandCoins,
  TrendingUp,
  Globe,
  Flame,
  Hourglass,
  BookOpenCheck,
  Rocket,
  FolderOpenDot
} from "lucide-react";


export const productsMenu = [
{
 category:"BUSINESS BANKING",

 items:[
  {
    title:"Business bank accounts",
    description:"Your own operational account",
    icon: Building2
  }
 ]

},


{
 category:"PLATFORM BANKING",

 items:[

 {
  title:"Embedded bank accounts",
  description:"Bank accounts to power any product",
  icon: Wallet
 },

 {
  title:"Savings accounts",
  description:"Interest-bearing accounts for custmer",
  icon: ChartNoAxesCombined
 },

 {
  title:"Safeguarding accounts",
  description:"Ringfenced accounts",
  icon: ShieldCheck
 },
 {
    title:"Client Money Accounts",
    description:"CASS and CMP compliance accounts",
    icon:Users
 }

 ]

},

{
    category:"Onboarding",
    items:[
        {
            title:"Verify",
            description:"Automated Customer Onboarding and Kyc",
            icon:Eye
        }
    ]
},

{
    category:"Payments",
    items:[
        {
        title:"Payments",
        description:"Api enabled payment options",
        icon:ArrowLeftRight
      },
    ]
}

]




export const solutionsMenu = [
    {
        title:"Payroll",
        description:"Enhance Employee Benifits with saving",
        icon:WalletCards
    },
    {
        title:"PropTech",
        description:"Manage Client money Properly",
        icon:House
    },
    {
        title:"Lending",
        description:"Simpify loan collection and reporting",
        icon:HandCoins 
    },
    {
        title:"WealthTech",
        description:"Power Investment and saving products",
        icon:TrendingUp
    },
    {
        title:"FX and Remittance",
        description:"Enable Cross Border Payment Easily",
        icon:Globe
    },
    {
        title:"Em-Money and Payment",
        description:"Build Compliant payment solutions",
        icon:Flame 
    }

]


export const developersMenu = [
    {
        title:"SandBox",
        description:"Free Testing With real infrastructure",
        icon:Hourglass
    },
    {
        title:"Documentation",
        description:"Api-reference and guides",
        icon:BookOpenCheck
    },
    {
        title:"Release Notes",
        description:"Latest platform updates and features",
        icon:Rocket 
    },
    {
        title:"Status",
        description:"Real-time system Monitoring",
        icon:FolderOpenDot
    },

]


export const companyMenu = [
    {
        title:"About"
    },
     {
        title:"Culture"
    },
     {
        title:"How we write"
    },
     {
        title:"Careers"
    },
    {
        title:"NewRoom"
    },
    {
        title:"Contact Us"
    }



]


export const resourcesMenu = [
    {
        title:"Blog"
    },
    {
        title:"Griffin Uncut"
    },
    {
        title:"Customers Stories"
    },
    {
        title:"Events"
    },
    {
        title:"FAQs"
    }
]