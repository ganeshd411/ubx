import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Customresuccess } from '../customresuccess/customresuccess';
import { Experiencecomponent } from '../experiencecomponent/experiencecomponent';

@Component({
  selector: 'app-next-generation',
  imports: [CommonModule,Customresuccess,Experiencecomponent],
   standalone: true,
  templateUrl: './next-generation.html',
  styleUrl: './next-generation.css',
})
export class NextGeneration {
bannerImage = 'assets/images/next-generation.jpg';
features = [
  { title: 'Infinite Scalability', icon: 'bi-cloud-check' },
  { title: '11x9 Data Durability', icon: 'bi-shield-check' },
  { title: 'Enterprise-Grade Security', icon: 'bi-gear' },
  { title: 'Optimized for AI & Data Lakes', icon: 'bi-currency-dollar' },
   { title: 'High-Performance Access', icon: 'bi-currency-dollar' },
];

 overview = {
    title: 'OVERVIEW',
    description: `UBX Object Storage provides a simple and efficient way to store unlimited unstructured data in the cloud. Its distributed architecture ensures performance, durability, and failure resilience, while the UBX Management Console offers straightforward control over buckets, access keys, permissions, and usage metrics.`,
    description2: `Whether you're handling massive AI datasets, large media files, long-term logs, or mission-critical backups, UBX provides predictable performance, strong isolation, and a seamless management experience — all backed by enterprise reliability.`,
      };
 capabilities = [
    {
      title: 'Fast & Reliable Performance',
      desc: 'Optimized I/O paths, parallel object operations, and distributed node architecture ensure fast reads and writes—ideal for AI, analytics, media processing, and backup workloads.',
      img: 'assets/images/cap-1.jpg'
    },
    {
      title: 'Always-On Data Protection',
      desc: 'Data is continuously safeguarded through replication or erasure coding, automatic healing, integrity checks, versioning, and retention features.',
      img: 'assets/images/cap-2.jpg'
    },
    {
      title: 'Endpoint & Global Access',
      desc: 'Users provide secure global access points, enabling low-latency connectivity for applications across regions.',
      img: 'assets/images/cap-3.jpg'
    },
    {
      title: 'Intelligent Storage Optimization',
      desc: 'Automated lifecycle policies move cold or infrequently accessed data to lower-cost tiers.',
      img: 'assets/images/cap-4.jpg'
    },
    {
      title: 'High Availability',
      desc: 'Our resilient multi-node infrastructure ensures continuous service uptime and minimal disruption.',
      img: 'assets/images/cap-5.jpeg'
    }
  ];

   heading = 'Services That Power Your Data Needs — Now and in the Future';
  
cards = [
  {
    title: 'UBX Data Lake Storage',
    image: 'assets/images/centralized.jpg',   // change path if needed
    shortDesc: 'Store and manage large datasets for analytics, ETL, and big data workflows',
    fullDesc: `Desktops, applications, and business data are hosted and managed centrally.
This ensures secure access, simplified management, and consistent performance across the organization.`,
    open: false
  },
  {
    title: 'UBX AI Dataset Storage',
    image: 'assets/images/byod.jpg',
    shortDesc: 'High-speed storage for machine learning training data and model files.',
    fullDesc: `Users can securely access desktops from personal devices or thin clients.

Enable secure access from laptops, desktops, or thin clients without storing data on endpoints, reducing device-level risk while improving workforce flexibility.`,
    open: false   // this card is open in your screenshot
  },
  {
    title: 'UBX Media Object Storage',
    image: 'assets/images/backup.jpg',
    shortDesc: 'Reliable storage for videos, images, and creative media assets.',
    fullDesc: `Built-in backup protects virtual desktops and user data.
Ensure fast recovery, business continuity, and protection against data loss with automated backup systems.`,
    open: false
  },
  {
    title: 'UBX Backup & Archival Storage',
    image: 'assets/images/pricing.jpg',
    shortDesc: 'Durable, low-cost storage for backups, snapshots, & long-term retention.',
    fullDesc: `A simple, subscription-based pricing model with no large upfront costs.
Enjoy predictable monthly expenses and scalable plans designed to grow with your business.`,
    open: false
  }
];


 activeIndex = 0; // initially open first card

services = [
  {
    title: 'UBX Data Lake Storage',
    desc: 'Store and manage large datasets for analytics, ETL, and big data workflows',
    image: 'assets/images/service-1.jpg'
  },
  {
    title: 'UBX AI Dataset Storage',
    desc: 'Store and manage large datasets for analytics, ETL, and big data workflows',
    image: 'assets/images/service-2.jpg'
  },
  {
    title: 'UBX Media Object Storage',
    desc: 'Store and manage large datasets for analytics, ETL, and big data workflows',
    image: 'assets/images/service-3.jpg'
  },
  {
    title: 'UBX Backup & Archival Storage',
    desc: 'Store and manage large datasets for analytics, ETL, and big data workflows',
    image: 'assets/images/service-4.jpg'
  }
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

  toggleCard(index: number) {
  this.cards[index].open = !this.cards[index].open;
  
}
}
