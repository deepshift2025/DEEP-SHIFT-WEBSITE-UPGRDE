
import React from 'react';
import { 
  Bot, 
  Cpu, 
  Settings, 
  BarChart, 
  BookOpen, 
  Stethoscope, 
  Briefcase, 
  Globe, 
  Sprout, 
  Building2, 
  Users,
  Store
} from 'lucide-react';

export const COLORS = {
  navy: '#1a2332',
  orange: '#FF0174', 
  blue: '#02B4E8', 
};

export const SERVICES = [
  {
    id: 'automation',
    title: 'AI Automation',
    description: 'Eliminate repetitive tasks and optimize legacy systems with bespoke automation that delivers measurable value.',
    icon: <Settings className="w-8 h-8" />
  },
  {
    id: 'ai-agents',
    title: 'Agentic AI (AI Agents)',
    description: 'Building intelligent agents capable of planning, reasoning, and executing complex business goals with precision.',
    icon: <Bot className="w-8 h-8" />
  },
  {
    id: 'custom-llms',
    title: 'Custom LLM Development',
    description: 'Proprietary Large Language Models fine-tuned on your business data for absolute privacy and domain expertise.',
    icon: <Cpu className="w-8 h-8" />
  },
  {
    id: 'consulting',
    title: 'AI Consulting',
    description: 'Strategic AI roadmapping and readiness assessments to prepare your organization for the next decade of growth.',
    icon: <BarChart className="w-8 h-8" />
  },
  {
    id: 'training',
    title: 'AI Training',
    description: 'Empowering teams to leverage AI tools effectively through role-specific, interactive corporate workshops.',
    icon: <BookOpen className="w-8 h-8" />
  }
];

export const INDUSTRIES = [
  { id: 'banking', name: 'Banking & Finance', icon: <Briefcase className="w-6 h-6" /> },
  { id: 'healthcare', name: 'Healthcare', icon: <Stethoscope className="w-6 h-6" /> },
  { id: 'telecom', name: 'Telecommunications', icon: <Globe className="w-6 h-6" /> },
  { id: 'agriculture', name: 'Agriculture', icon: <Sprout className="w-6 h-6" /> },
  { id: 'education', name: 'Education', icon: <BookOpen className="w-6 h-6" /> },
  { id: 'government', name: 'Public Sector', icon: <Building2 className="w-6 h-6" /> },
  { id: 'logistics', name: 'Logistics', icon: <Users className="w-6 h-6" /> },
  { id: 'retail', name: 'Retail', icon: <Store className="w-6 h-6" /> },
];

export const INITIAL_NEWS_POSTS = [
  {
    id: '1',
    title: "East African AI Summit 2025",
    date: "2025-11-14",
    loc: "Kampala, Uganda",
    desc: "Deep Shift AI hosted the premier summit for regional tech leaders to discuss agentic AI frameworks.",
    tag: "Event",
    images: [
      "https://images.unsplash.com/photo-1540575861501-7ad060e39fe1?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  {
    id: '2',
    title: "Series A Funding Success",
    date: "2025-10-02",
    loc: "Nairobi, Kenya",
    desc: "Secured strategic investment to scale our local language NLP engine across the continent.",
    tag: "Corporate",
    images: [
      "https://images.unsplash.com/photo-1553484771-047a44eee27b?auto=format&fit=crop&q=80&w=1000",
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&q=80&w=1000"
    ]
  },
  {
    id: '3',
    title: "Linguistic Hub Initiative",
    date: "2025-09-15",
    loc: "Nakawa Hub",
    desc: "Expanding our data center to support 120+ low-resource languages by year-end.",
    tag: "News",
    images: [
      "https://images.unsplash.com/photo-1558494949-ef010cbdcc48?auto=format&fit=crop&q=80&w=1000"
    ]
  }
];

export const INITIAL_GALLERY_IMAGES = [
  "https://i.postimg.cc/7P33DZfq/aaas.jpg",
  "https://i.postimg.cc/SxsCWLV4/as.jpg",
  "https://i.postimg.cc/g2J8vy4n/dfsfdfdfsd.jpg",
  "https://i.postimg.cc/5275GKjQ/edssfdsfdfdfd.jpg",
  "https://i.postimg.cc/Hs3bcv0W/ssd.jpg",
  "https://i.postimg.cc/MpTVy0tW/ssdsd.jpg",
  "https://i.postimg.cc/dV1r8RnD/Whats-App-Image-2025-12-30-at-11-47-47-PM.jpg",
  "https://i.postimg.cc/HkxXQ03J/Whats-App-Image-2025-12-30-at-11-47-47-PM-(1).jpg",
  "https://i.postimg.cc/JznZb3Kn/Whats-App-Image-2025-12-30-at-11-47-48-PM.jpg",
  "https://i.postimg.cc/JznZb3Kz/Whats-App-Image-2025-12-30-at-11-47-48-PMs.jpg",
  "https://i.postimg.cc/Vk6nj94L/Whats-App-Image-2025-12-30-at-11-48-21-PMs.jpg",
  "https://i.postimg.cc/JznZb3KM/Whats-App-Image-2025-12-30-at-11-48-22-PM.jpg",
  "https://i.postimg.cc/mgDCQ3Vs/Whats-App-Image-2025-12-30-at-11-48-22-PMa.jpg",
  "https://i.postimg.cc/mgDCQ3VW/Whats-App-Image-2025-12-30-at-11-48-23-PMd.jpg",
  "https://i.postimg.cc/HkxXQ03G/Whats-App-Image-2025-12-30-at-11-48-23-PMdd.jpg",
  "https://i.postimg.cc/jdvyw36x/Whats-App-Image-2025-12-30-at-11-48-24-PM.jpg",
  "https://i.postimg.cc/MKt1M30x/Whats-App-Image-2025-12-30-at-11-48-24-PMd.jpg",
  "https://i.postimg.cc/wTFDy45z/Whats-App-Image-2025-12-30-at-11-48-25-PMdsa.jpg",
  "https://i.postimg.cc/MKt1M308/Whats-App-Image-2025-12-30-at-11-48-25-PMhj.jpg",
  "https://i.postimg.cc/wTFDy45K/Whats-App-Image-2025-12-30-at-11-48-26-PM6.jpg",
  "https://i.postimg.cc/zXpTb2C4/Whats-App-Image-2025-12-30-at-11-48-26-PMes.jpg",
  "https://i.postimg.cc/J4KjDY3V/Whats-App-Image-2025-12-30-at-11-48-26-PMse.jpg",
  "https://i.postimg.cc/qMQ2hDsP/Whats-App-Image-2025-12-30-at-11-48-27-PMffgg.jpg",
  "https://i.postimg.cc/Yq8QGD6P/Whats-App-Image-2025-12-30-at-11-48-27-PMjjhg.jpg",
  "https://i.postimg.cc/VL4XrZqH/Whats-App-Image-2025-12-30-at-11-48-28-PMwas.jpg",
  "https://i.postimg.cc/9F1yRgd8/Whats-App-Image-2025-12-30-at-11-48-28-PMwer.jpg",
  "https://i.postimg.cc/VL4XrZq7/Whats-App-Image-2025-12-30-at-11-48-28-PMww.jpg",
  "https://i.postimg.cc/sDK5QHYT/Whats-App-Image-2025-12-30-at-11-48-29-PMsd.jpg",
  "https://i.postimg.cc/vHX5g2r3/Whats-App-Image-2025-12-30-at-11-48-29-PMssd.jpg",
  "https://i.postimg.cc/65zC2brc/Whats-App-Image-2025-12-30-at-11-48-30-PMghj.jpg",
  "https://i.postimg.cc/02Z7MXYd/Whats-App-Image-2025-12-30-at-11-48-31-PMdd.jpg",
  "https://i.postimg.cc/wTFDy4XV/Whats-App-Image-2025-12-30-at-11-48-31-PMssd.jpg",
  "https://i.postimg.cc/rFqSp2rZ/Whats-App-Image-2025-12-30-at-11-48-32-PMas.jpg",
  "https://i.postimg.cc/dtJ80cy6/Whats-App-Image-2025-12-30-at-11-48-32-PMee.jpg",
  "https://i.postimg.cc/xT9KdVzg/Whats-App-Image-2025-12-30-at-11-48-32-PMwww.jpg",
  "https://i.postimg.cc/WbsM4ckn/Whats-App-Image-2025-12-30-at-11-48-33-PMll.jpg",
  "https://i.postimg.cc/X7nwv6Cs/Whats-App-Image-2025-12-30-at-11-48-33-PMssssaa.jpg",
  "https://i.postimg.cc/65BdQxvC/Whats-App-Image-2025-12-30-at-11-48-36-P.jpg",
  "https://i.postimg.cc/65BdQxvR/Whats-App-Image-2025-12-30-at-11-48-37-PMkk.jpg",
  "https://i.postimg.cc/Dy7qz3XL/Whats-App-Image-2025-12-30-at-11-48-37-PMyyt.jpg",
  "https://i.postimg.cc/jdRzjY72/Whats-App-Image-2025-12-30-at-11-48-38-PM.jpg",
  "https://i.postimg.cc/Dy7qz3XZ/Whats-App-Image-2025-12-30-at-11-48-38-PMgg.jpg",
  "https://i.postimg.cc/5NfwtWCY/Whats-App-Image-2025-12-30-at-11-48-38-PMll.jpg",
  "https://i.postimg.cc/ZKJrqzdC/Whats-App-Image-2025-12-30-at-11-48-39-PM.jpg",
  "https://i.postimg.cc/66rrwpyG/Whats-App-Image-2025-12-30-at-11-48-40-PMdc.jpg",
  "https://i.postimg.cc/pVffxLp9/Whats-App-Image-2025-12-30-at-11-48-40-PMsd.jpg",
  "https://i.postimg.cc/2jQQmSV1/Whats-App-Image-2025-12-30-at-11-48-40-PMwwe.jpg",
  "https://i.postimg.cc/mZYYRgtZ/Whats-App-Image-2025-12-30-at-11-48-41-PMss.jpg",
  "https://i.postimg.cc/66rrwpy3/Whats-App-Image-2025-12-30-at-11-48-41-PMwww.jpg",
  "https://i.postimg.cc/KcPPF8Rx/Whats-App-Image-2025-12-30-at-11-48-43-PMssaaw.jpg",
  "https://i.postimg.cc/T2VVG3px/Whats-App-Image-2025-12-30-at-11-48-44-PMqww.jpg",
  "https://i.postimg.cc/c1RRZLrG/Whats-App-Image-2025-12-30-at-11-48-44-PMwwa.jpg",
  "https://i.postimg.cc/v8rrMZDp/Whats-App-Image-2025-12-30-at-11-48-45-PMaaa.jpg",
  "https://i.postimg.cc/HWwwHkVG/Whats-App-Image-2025-12-30-at-11-48-45-PMbbb.jpg",
  "https://i.postimg.cc/G3FFrmHw/Whats-App-Image-2025-12-30-at-11-48-46-PMaaa.jpg",
  "https://i.postimg.cc/QCJ1q0Rm/Whats-App-Image-2025-12-30-at-11-48-46-PMaaq.jpg",
  "https://i.postimg.cc/kGvKyfky/Whats-App-Image-2025-12-30-at-11-48-47-PMaawe.jpg",
  "https://i.postimg.cc/5ySLmnZq/Whats-App-Image_2025_12_31_at_12_02_27_AMss.jpg",
  "https://i.postimg.cc/MHmVYdh7/Whats-App-Image_2025_12_31_at_12_02_28_AMasaw.jpg",
  "https://i.postimg.cc/Y0zYxbJY/Whats-App-Image_2025_12_31_at_12_02_28_AMweer.jpg",
  "https://i.postimg.cc/ZnxpLV1y/Whats-App-Image_2025_12_31_at_12_03_05_AMert.jpg",
  "https://i.postimg.cc/3NFmZnP2/Whats-App-Image_2025_12_31_at_12_03_05_AMwa.jpg",
  "https://i.postimg.cc/wMQLk0SR/Whats-App-Image_2025_12_31_at_12_03_06_AMsa.jpg",
  "https://i.postimg.cc/BbBHCMdZ/Whats-App-Image_2025_12_31_at_12_03_06_AMsasa.jpg",
  "https://i.postimg.cc/yxycTvw8/Whats-App-Image_2025_12_31_at_12_03_06_AMssa.jpg",
  "https://i.postimg.cc/KjDB5JdZ/Whats-App-Image_2025_12_31_at_12_03_07_AMasasd.jpg",
  "https://i.postimg.cc/d3jr94zs/Whats-App-Image_2025_12_31_at_12_03_07_AMwae.jpg",
  "https://i.postimg.cc/Hn9XtBfg/Whats-App-Image_2025_12_31_at_12_03_08_AMasasd.jpg",
  "https://i.postimg.cc/1XQD6LY3/Whats-App-Image_2025_12_31_at_12_03_09_AMdds.jpg",
  "https://i.postimg.cc/x82LHWF8/Whats-App-Image_2025_12_31_at_12_03_09_AMds.jpg",
  "https://i.postimg.cc/tJjFPLmR/Whats-App-Image_2025_12_31_at_12_03_09_AMssa.jpg",
  "https://i.postimg.cc/j2byNGkx/Whats-App-Image_2025_12_31_at_12_03_09_AMwwee.jpg",
  "https://i.postimg.cc/Y0HQgJy7/Whats-App-Image_2025_12_31_at_12_03_10_AMddsds.jpg",
  "https://i.postimg.cc/prHK8g1H/Whats-App-Image_2025_12_31_at_12_03_10_AMdsds.jpg",
  "https://i.postimg.cc/ZnS631Dt/Whats-App-Image_2025_12_31_at_12_03_10_AMsad.jpg",
  "https://i.postimg.cc/MHS1Rh3g/Whats-App-Image_2025_12_31_at_12_03_11_AMasadsdffd.jpg",
  "https://i.postimg.cc/90hyTvgk/Whats-App-Image_2025_12_31_at_12_03_11_AMdsdsa.jpg",
  "https://i.postimg.cc/brh1bKVF/Whats-App-Image_2025_12_31_at_12_03_11_AMdsdsf.jpg",
  "https://i.postimg.cc/6qXCRD1s/Whats-App-Image_2025_12_31_at_12_03_11_AMsads.jpg",
  "https://i.postimg.cc/RFfcWMdD/Whats-App-Image_2025_12_31_at_12_03_12_AMasadfde.jpg",
  "https://i.postimg.cc/9MTGDWbK/Whats-App-Image_2025_12_31_at_12_03_12_AMdsdds.jpg",
  "https://i.postimg.cc/90hyTvgL/Whats-App-Image_2025_12_31_at_12_03_12_AMsddsf.jpg",
  "https://i.postimg.cc/9MTGDWbk/Whats-App-Image_2025_12_31_at_12_03_13_AMaewewf.jpg",
  "https://i.postimg.cc/KzLn1Zfs/Whats-App-Image_2025_12_31_at_12_03_13_AMasadde.jpg",
  "https://i.postimg.cc/9MTGDWb8/Whats-App-Image_2025_12_31_at_12_03_13_AMdsfd.jpg",
  "https://i.postimg.cc/RFfcWMdG/Whats-App-Image_2025_12_31_at_12_03_14_AM.jpg",
  "https://i.postimg.cc/63Rd89cY/Whats-App-Image_2025_12_31_at_12_03_14_AMfdfdg.jpg",
  "https://i.postimg.cc/TwmrKR0J/Whats-App-Image_2025_12_31_at_12_03_14_AMsasads.jpg",
  "https://i.postimg.cc/JnJbs1xZ/Whats-App-Image_2025_12_31_at_12_03_16_AM.jpg",
  "https://i.postimg.cc/V6MjJYgg/Whats-App-Image_2025_12_31_at_12_03_16_AMsds.jpg",
  "https://i.postimg.cc/RFfcWMd7/Whats-App-Image_2025_12_31_at_12_03_17_AM.jpg",
  "https://i.postimg.cc/VN2qsSqr/Whats-App-Image_2025_12_31_at_12_03_17_AMdsfdf.jpg",
  "https://i.postimg.cc/JnJbs1xB/Whats-App-Image_2025_12_31_at_12_03_17_AMeasdsd.jpg",
  "https://i.postimg.cc/Ss8Wnydj/Whats-App-Image_2025_12_31_at_12_03_17_AMs.jpg",
  "https://i.postimg.cc/YST6246v/Whats-App-Image_2025_12_31_at_12_03_18_AMasddsd.jpg",
  "https://i.postimg.cc/xdBvjkv1/Whats-App-Image_2025_12_31_at_12_03_18_AMasddsdasds.jpg",
  "https://i.postimg.cc/5tDB9HB9/Whats-App-Image_2025_12_31_at_12_03_18_AMasdsfdfdsf.jpg",
  "https://i.postimg.cc/jjBHqWHW/Whats-App-Image_2025_12_31_at_12_03_18_AMdsfsfds.jpg",
  "https://i.postimg.cc/yN2m6Jm3/Whats-App-Image_2025_12_31_at_12_03_18_AMsasdadsa.jpg",
  "https://i.postimg.cc/g01VcwVm/Whats-App-Image_2025_12_31_at_12_03_19_AMaww.jpg",
  "https://i.postimg.cc/TPBV2yVd/Whats-App-Image_2025_12_31_at_12_03_19_AMsadsd.jpg",
  "https://i.postimg.cc/5tX5M5Cx/Whats-App-Image_2025_12_31_at_12_03_19_AMssdads.jpg",
  "https://i.postimg.cc/tgsdHdxQ/Whats-App-Image_2025_12_31_at_12_03_20_AMsdadsd.jpg",
  "https://i.postimg.cc/wB15d5mz/Whats-App-Image_2025_12_31_at_12_03_21_AMsadsds.jpg",
  "https://i.postimg.cc/xdXGSGzS/Whats-App-Image_2025_12_31_at_12_03_21_AMsdsd.jpg",
  "https://i.postimg.cc/YSvNwNm5/Whats-App-Image_2025_12_31_at_12_03_22_AMasdd.jpg",
  "https://i.postimg.cc/FKYbQbJ6/Whats-App-Image_2025_12_31_at_12_03_22_AMsdasdsd.jpg",
  "https://i.postimg.cc/mrP3G3FK/Whats-App-Image_2025_12_31_at_12_03_22_AMsdsds.jpg",
  "https://i.postimg.cc/N0K8w8rS/Whats-App-Image_2025_12_31_at_12_03_22_AMsdsdsds.jpg",
  "https://i.postimg.cc/Bvj5G51g/Whats-App-Image_2025_12_31_at_12_03_23_AMasadd.jpg",
  "https://i.postimg.cc/xdXGSGbs/Whats-App-Image_2025_12_31_at_12_03_23_AMsasa.jpg",
  "https://i.postimg.cc/hty8wZh3/Whats-App-Image_2025_12_31_at_12_03_23_AMsdsas.jpg",
  "https://i.postimg.cc/Gp4P1Psx/Whats-App-Image_2025_12_31_at_12_03_23_AMsdsdsd.jpg",
  "https://i.postimg.cc/Gm7PNg9q/Whats-App-Image_2025_12_31_at_12_03_24_AMasad.jpg",
  "https://i.postimg.cc/y8Qh5pWf/Whats-App-Image_2025_12_31_at_12_03_24_AMdsdsa.jpg",
  "https://i.postimg.cc/sg6P8H19/Whats-App-Image_2025_12_31_at_12_03_24_AMdsdsawedssas.jpg",
  "https://i.postimg.cc/cL97jk67/Whats-App-Image_2025_12_31_at_12_03_25_AMasdsfdfdvcfgfg.jpg",
  "https://i.postimg.cc/K8q7Vp4g/Whats-App-Image_2025_12_31_at_12_03_25_AMsdsdsdsa.jpg",
  "https://i.postimg.cc/Jz63gYtt/Whats-App-Image_2025_12_31_at_12_03_26_AMdsdsf.jpg",
  "https://i.postimg.cc/7Zs1ctbC/Whats-App-Image_2025_12_31_at_12_10_07_AMdsfdf.jpg",
  "https://i.postimg.cc/K8q7Vp4Y/Whats-App-Image_2025_12_31_at_12_10_09_AMasdsdsdsdxs.jpg",
  "https://i.postimg.cc/3xSj6fWR/Whats-App-Image_2025_12_31_at_12_10_09_AMsdsds.jpg",
  "https://i.postimg.cc/hty8wZhP/Whats-App-Image_2025_12_31_at_12_10_11_AMdfsfdsffd.jpg",
  "https://i.postimg.cc/P5rzSnfw/Whats-App-Image_2025_12_31_at_12_10_11_AMdssfvfgfgs.jpg",
  "https://i.postimg.cc/sgD9TCfB/Whats-App-Image_2025_12_31_at_12_10_11_AMwerereff.jpg",
  "https://i.postimg.cc/GmhJXn38/Whats-App-Image_2025_12_31_at_12_10_12_AMasadse.jpg",
  "https://i.postimg.cc/QdxkfZNV/Whats-App-Image_2025_12_31_at_12_10_12_AMerefdfd.jpg",
  "https://i.postimg.cc/g2kqgbcJ/Whats-App-Image_2025_12_31_at_12_10_12_AMwewwererer.jpg",
  "https://i.postimg.cc/sgD9TCff/Whats-App-Image_2025_12_31_at_12_10_13_AMwererqwews.jpg",
  "https://i.postimg.cc/bwNHmfYN/Whats-App-Image_2025_12_31_at_12_10_13_AMweweqwe.jpg",
  "https://i.postimg.cc/g2kqgbcd/Whats-App-Image_2025_12_31_at_12_10_14_AMdsfdsff.jpg",
  "https://i.postimg.cc/135cv1R9/Whats-App-Image_2025_12_31_at_12_10_14_AMqwew.jpg",
  "https://i.postimg.cc/9QFtLHXC/Whats-App-Image_2025_12_31_at_12_10_14_AMssdsd.jpg",
  "https://i.postimg.cc/0y2dV159/Whats-App-Image_2025_12_31_at_12_10_15_AMsdasdsad.jpg",
  "https://i.postimg.cc/t4CtBGRG/Whats-App-Image_2025_12_31_at_12_10_15_AMsdsadasda.jpg",
  "https://i.postimg.cc/rwFCf2yX/Whats-App-Image_2025_12_31_at_12_10_15_AMsdsdas.jpg",
  "https://i.postimg.cc/x1Ty6VjS/Whats-App-Image_2025_12_31_at_12_10_16_AMasadsadd.jpg",
  "https://i.postimg.cc/W1b65cNK/Whats-App-Image_2025_12_31_at_12_10_17_AMdsdasdsasads.jpg",
  "https://i.postimg.cc/fRLmx75t/Whats-App-Image_2025_12_31_at_12_10_18_AMdfdfsdfsdfdsf.jpg"
];

export const NAV_LINKS = [
  { 
    label: 'Services', 
    path: '/services'
  },
  { label: 'Projects', path: '/projects' },
  { label: 'Solutions', path: '/solutions' },
  { 
    label: 'Careers', 
    path: '/careers/jobs',
    subLinks: [
      { label: 'Jobs', path: '/careers/jobs' },
      { label: 'Internships', path: '/careers/internships' },
      { label: 'AI Training', path: '/careers/training' }
    ]
  },
  { label: 'About', path: '/about' },
  { label: 'News & Events', path: '/news-events' },
  { label: 'Contact', path: '/contact' },
];
