import type { StaticImageData } from 'next/image';

import hmImg from '@/app/assets/hmImg.png'
import starterImg from '@/app/assets/startedImg.png'
import growthImg from '@/app/assets/growthImg.png'
import businessImg from '@/app/assets/businessImg.png'

export type Service = { title: string; titlehighlight:string ; highlight: string; bold: string; description: string; description2: string; image: StaticImageData; orderUrl: string; prices: Record<Currency, number>; priceSuffix?: string; };

export type Currency = 'GBP' | 'USD' | 'EUR' | 'RON';

export const services: Service[] = [

  { titlehighlight:'Premium',
    title: 'Hosting & Maintenance',
    highlight: 'Keep your website online, secure, maintained and up to date without having to manage the technical side yourself.',
    bold: 'Cancel anytime. No long-term contract.',
    description: 'Hosting & Maintenance is a fully managed service for businesses that want their website taken care of after development.',
    description2: 'I handle the technical infrastructure, monitoring, backups, maintenance and small content changes so you can focus on running your business instead of worrying about servers, databases and website updates.',
    image: hmImg,
    orderUrl: 'https://www.freelancer.com/service/web_services/hosting-and-maintenance?sb=t',
    prices: { GBP: 35, USD: 45.58, EUR: 41.94, RON: 224.23 },
    priceSuffix: '/ month',
  },

  { titlehighlight:'Basic',
    title: 'Hosting & Maintenance',
    highlight: 'Keep your website hosted, backed up and up to date without dealing with the technical side yourself. ',
    bold: 'Cancel anytime. No long-term contract.',
    description: 'Basic Hosting & Maintenance is a managed service for businesses that need reliable website hosting and essential maintenance after development. ',
    description2: ' I handle your website hosting, database management, backups and small content changes, so you can focus on running your business without worrying about the technical infrastructure. ',
    image: hmImg,
    orderUrl: 'https://www.freelancer.com/service/web_hosting/basic-hosting-and-maintenance?sb=t',
    prices: { GBP: 26.55, USD: 34.67, EUR: 31.71, RON: 168.98 },
    priceSuffix: '/ month',
  },

  { titlehighlight:'',
    title: 'Starter Website',
    highlight: 'A professional one-page website designed to get your business online quickly.',
    bold: '',
    description: 'Starter Website is ideal for small businesses, restaurants, cafés, barbers, hair stylists, tradespeople, local services, freelancers, and anyone who needs a professional online presence without the cost and complexity of a large website.',
    description2: 'Your website will be designed around your business, work smoothly on phones and computers, and give potential customers an easy way to contact or book with you.',
    image: starterImg,
    orderUrl: 'https://www.freelancer.com/service/web_development/starter-website?sb=t',
    prices: { GBP: 100, USD: 130.23, EUR: 119.84, RON: 640.66 },
  },

  { titlehighlight:'',
    title: 'Growth Website',
    highlight: 'A complete multi-page website built to give your growing business a stronger online presence.',
    bold: '',
    description: 'Growth Website is designed for businesses that need more than a simple landing page. With up to three pages, advanced SEO, analytics, a sitemap and a modern development framework, this package gives your business a more established and professional presence online.',
    description2: 'It’s a strong choice for businesses that want customers to discover their services, understand what they offer and easily get in touch or make a booking.',
    image: growthImg,
    orderUrl: 'https://www.freelancer.com/service/website_design/growth-website?sb=t',
    prices: { GBP: 135, USD: 176.32, EUR: 161.24, RON: 859.22},
  },

  { titlehighlight:'',
    title: 'Business Website',
    highlight: 'A complete multi-page business website built around your brand, tailored to your customers, and designed to help you achieve your goals.',
    bold: '',
    description: 'Business Website is our most comprehensive standard website package. It’s designed for businesses that need multiple pages, advanced optimisation and custom functionality rather than a basic online presence.',
    description2: 'With up to ten pages, full SEO optimisation, Google Maps integration, analytics, advanced performance work and custom functionality, the Business Website gives you the flexibility to build a serious online platform around your business.',
    image: businessImg,
    orderUrl: 'https://www.freelancer.com/service/web_development/business-website?sb=t',
    prices: { GBP: 240, USD: 312.55, EUR: 287.61, RON: 1537.58 },
  }


  // { title: 'Service title',
  //   highlight: '',
  //   bold: '',
  //   description: '',
  //   description2: '',
  //   image: hmImg,
  //   orderUrl: '#'
  // },

];
