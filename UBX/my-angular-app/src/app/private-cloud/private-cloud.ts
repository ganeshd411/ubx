import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Customresuccess } from '../customresuccess/customresuccess';

@Component({
  selector: 'app-private-cloud',
  imports: [CommonModule,Customresuccess],
   standalone: true,
  templateUrl: './private-cloud.html',
  styleUrl: './private-cloud.css',
})
export class PrivateCloud {
bannerImage = 'assets/images/public-cloud.jpg';
features = [
  { title: '99.99% Uptime', icon: 'bi-cloud-check' },
  { title: 'Built-in Backup & DR', icon: 'bi-shield-check' },
  { title: 'Management Included', icon: 'bi-gear' },
  { title: 'Predictable Cost', icon: 'bi-currency-dollar' },
];

  overview = {
    title: 'OVERVIEW',
    description: `Our Private Cloud unifies compute, storage, and networking for high performance and resilience.
    Built on FlashStack, it offers consistent speed, built-in protection, and effortless scalability —
    all fully managed with predictable cost.`
  };

   heading = 'Business Advantage';
  subHeading = 'Performance Like On-Prem. Efficiency Like Cloud.';

  cards = [
    {
      title: 'Enterprise-Grade Performance',
      desc: 'On-prem-class speed with low latency and N+1 reliability',
      image: 'assets/images/performance__1.jpeg'
    },
    {
      title: 'Predictable Costs',
      desc: 'Fixed monthly OpEx with no hidden or metered charges',
      image: 'assets/images/costs.jpg'
    },
    {
      title: 'Security & Compliance',
      desc: 'Single-tenant setup with encryption and dedicated firewalls',
      image: 'assets/images/security.jpg'
    },
    {
      title: 'Global Reach',
      desc: 'Global BGP4 network and Anycast DNS for consistent low latency',
      image: 'assets/images/global.jpg'
    },
    {
      title: 'Built-In Business Continuity',
      desc: 'Integrated backup and DR with near-zero RPO/RTO',
      image: 'assets/images/continuity.jpg'
    },
    {
      title: '24/7 Support / Managed Services',
      desc: 'Full control over infrastructure and data location for compliance',
      image: 'assets/images/support.jpg'
    }
  ];

 
}
