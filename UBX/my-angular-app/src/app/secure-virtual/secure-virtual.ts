import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Customresuccess } from '../customresuccess/customresuccess';
import { Experiencecomponent } from '../experiencecomponent/experiencecomponent';
interface Layer {
  title: string;
  image: string;
}
export interface UbxLayer {
  no: string;
  title: string;
  image: string;     // dynamic image
  points: string[];
  capability: string;
  open: boolean;     // 👈 toggle state (open / close)
}
@Component({
  selector: 'app-secure-virtual',
  imports: [CommonModule,Customresuccess,Experiencecomponent],
   standalone: true,
  templateUrl: './secure-virtual.html',
  styleUrl: './secure-virtual.css',
})
export class SecureVirtual {
   displayedImageIndex: any;
  ngOnInit() {
  // Open first layer by default
   this.layersGET.forEach(layer => layer.open = false);

  // Default image (first one)
  this.displayedImageIndex = 0;
  //this.layersGET[0].open = true;
}
bannerImage = 'assets/images/security-new.jpg';
features = [
  { title: 'Secure Access', icon: 'bi-cloud-check' },
  { title: 'High Performance', icon: 'bi-shield-check' },
  { title: 'Scalable Design', icon: 'bi-gear' },
  { title: 'Compliance-Ready', icon: 'bi-currency-dollar' },
   { title: 'Fully Managed', icon: 'bi-currency-dollar' },
];

 overview = {
    title: 'OVERVIEW',
    description: `Our Private Cloud unifies compute, storage, and networking for high performance and resilience.
    Built on FlashStack, it offers consistent speed, built-in protection, and effortless scalability —
    all fully managed with predictable cost.`
  };

   layers: Layer[] = [
    { title: 'Cloud VDI', image: '/assets/images/cloud_vdi.jpg' },
    { title: 'Hybrid VDI', image: '/assets/images/hybrid_vdi.jpg' },
    
  ];

   items = [
    {
      title: 'Snapshot RP',
      description:
        'UBX Cloud delivers measurable, strategic benefits that extend beyond backup—empowering resilience, governance, security, and operational confidence across your entire environment'
    },
    {
      title: 'Customer Stories',
      description:
        'UBX Cloud delivers measurable, strategic benefits that extend beyond backup—empowering resilience, governance, security, and operational confidence across your entire environment'
    }
  ];

  layersGET: UbxLayer[] = [
    {
      no: '01',
      title: 'On-Prem VD',
      image: 'assets/images/ubx-cloud-secure-1.jpg',
      points: [
        ' Designed for organizations with strict data residency, compliance, or latency requirements. Desktops, applications, and data remain within your controlled environment while UBX manages performance, security, and availability.',
        
      ],
      capability: 'For strict data residency or regulatory control',
      open: false
    },
    {
      no: '02',
      title: 'Cloud VDI',
      image: 'assets/images/ubx-cloud-secure-2.jpg',
      points: [
        ' Secure, scalable virtual desktops hosted in enterprise-grade cloud infrastructure. Ideal for remote workforces and growing teams that require rapid deployment, flexible scaling, and reduced infrastructure overhead.',
        
      ],
      capability: 'Flexible, scalable desktops hosted in secure cloud environments',
      open: false
    },
    {
      no: '03',
      title: 'Hybrid VDI',
      image: 'assets/images/ubx-cloud-secure-3.jpg',
      points: [
        'A flexible model combining on-prem control with cloud scalability. Well suited for phased migrations, mixed workloads, or organizations balancing compliance needs with cloud agility.',
        
      ],
      capability:
        'Combine on-prem control with cloud scalability',
      open: false
    }
  ];

 
   heading = 'End-to-End VDI Excellence: From Blueprint to 24/7 Support';
  
cards = [
  {
    title: 'Centralized Desktops & Data',
    image: 'assets/images/centralized.jpg',   // change path if needed
    shortDesc: 'Desktops, applications, and business data are hosted and managed centrally.',
    fullDesc: `Desktops, applications, and business data are hosted and managed centrally.
This ensures secure access, simplified management, and consistent performance across the organization.`,
    open: false
  },
  {
    title: 'BYOD / Thin Client Access',
    image: 'assets/images/byod.jpg',
    shortDesc: 'Users can securely access desktops from personal devices or thin clients.',
    fullDesc: `Users can securely access desktops from personal devices or thin clients.

Enable secure access from laptops, desktops, or thin clients without storing data on endpoints, reducing device-level risk while improving workforce flexibility.`,
    open: false   // this card is open in your screenshot
  },
  {
    title: 'Integrated Backup & Recovery',
    image: 'assets/images/backup.jpg',
    shortDesc: 'Built-in backup protects virtual desktops and user data.',
    fullDesc: `Built-in backup protects virtual desktops and user data.
Ensure fast recovery, business continuity, and protection against data loss with automated backup systems.`,
    open: false
  },
  {
    title: 'Predictable Subscription Pricing',
    image: 'assets/images/pricing.jpg',
    shortDesc: 'A simple, subscription-based pricing model with no large upfront costs.',
    fullDesc: `A simple, subscription-based pricing model with no large upfront costs.
Enjoy predictable monthly expenses and scalable plans designed to grow with your business.`,
    open: false
  }
];
 toggleLayer(selectedLayer: UbxLayer) {
 
   // If clicked layer is already open → close all
   if (selectedLayer.open) {
     this.layersGET.forEach(layer => layer.open = false);
     return;
   }
 
   // Otherwise open only the clicked layer
   this.layersGET.forEach(layer => {
     layer.open = layer === selectedLayer;
   });
 
   // Update right-side image
   this.displayedImageIndex = this.layersGET.indexOf(selectedLayer);
 }

 toggleCard(index: number) {
  this.cards[index].open = !this.cards[index].open;
  
}
}
