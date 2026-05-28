import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Experiencecomponent } from '../experiencecomponent/experiencecomponent';
import { Customresuccess } from '../customresuccess/customresuccess';

interface EngagementStep {
  step: number;
  title: string;
  description: string;
  image: string;
}

interface ServiceItem {
  title: string;
  points: string[];
  image: string;
  reverse?: boolean;
}

@Component({
  selector: 'app-service-3',
  imports: [CommonModule,Experiencecomponent,Customresuccess],
  templateUrl: './service-3.html',
  styleUrl: './service-3.css',
   standalone: true,
})
export class Service3 {
 overview = {
    title: 'About the Service',
    description: `Our team of certified Veeam professionals ensures top-notch deployment services. We prioritize understanding and fulfilling each customers unique requirements. With extensive experience since the inception of Veeam software, UBX Cloud has mastered the complexities of Veeam deployment. Proven Track Record have successfully executed numerous deployment projects in USA and India, making us the go-to experts in this Veeam deployment.`,
    };

      benefits = [
    {
      text: `Offer flexible deployment models customized to meet customers' needs and business size,
      providing backup solutions with integrated security and compliance.`
    },
    {
      text: `Provide comprehensive managed services that enable customers to select add-on options
      for the full deployment, monitoring, and maintenance of their Veeam backup infrastructure.`
    },
    {
      text: `Assign dedicated account managers to deliver ongoing strategy and support for deployments,
      ensuring a smooth, customer-centric experience.`
    },
    {
      text: `Provide detailed documentation and a deployment roadmap before and after completion,
      offering a clear overview of implementations in the customer’s environment.`
    },
    {
      text: `Ensure all version upgrades and deployments are thoroughly tested before implementation,
      delivering a fully optimized and customizable backup environment.`
    },
    {
      text: `Provide complete hands-on experience and KT documents.
      Post-deployment training will be provided to customers.`
    },
    {
      text: `Assist customers in creating a ransomware-free environment, ensuring a cyber threat-free
      landscape that protects backups from any impacts.`
    },
    {
      text: `Our deployments integrate smoothly with VMware, Microsoft Azure, and AWS,
      making backup and recovery easier across multi-cloud environments.`
    }
  ];

deliverables = [
  {
    title: 'Design And Implementation Of High-Level Backup Architecture',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Setup Veeam Backup Server And Required Components',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Configure Backups With Application Consistency',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Encryption And Infrastructure Hardening',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Deduplication And Compression',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'GFS Backup Retention',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Multiple Backup Location And Scale-Out Repository Configuration',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Backup Archival To Cloud And S3 Repository',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Instant Recovery To Virtual Environment',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Agent Based Backup To Physical Workload',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Disaster Recovery Implementation And Support',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Flexible Backup Scheduling',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Backup Chain Verification And Sure Backup',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Setting Up RPO And RTO Based On Business Requirement',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Creating Air Gapped Environment Data Security',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Periodic Health Checks And Storage Level Corruption Guard Enabling',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Documentation For Setup And Support Information',
    cols: ['col-12', 'col-md-6', 'col-lg-3']
  },
  {
    title: 'Backup To Service Provider Location Following 3-2-1-0 Rule Of Backup Chain Validation',
    cols: ['col-12', 'col-lg-9']
  }
];



  steps: EngagementStep[] = [
    {
      step: 1,
      title: 'Approach',
      description:
        'Our sales team will approach you for the initial talk about the solution with the customer to collect the initial standpoint of requirement of solution.',
      image: 'assets/images/approach.jpg'
    },
    {
      step: 2,
      title: 'Analyze',
      description:
        'Pre-sales team will collect information contacting customer for the technical side solution and all initial discussion with customer for the data collection and will get ready for deployment along with SOW document will be prepared.',
      image: 'assets/images/analyze.jpg'
    },
    {
      step: 3,
      title: 'Design & Planning',
      description:
        'Our Pre-sales team will contact customers to review and size the hardware requirements for backup servers and identify additional needs such as IP addresses, hostnames, service accounts, SQL databases, storage, network, and hypervisors. Our experts will assist in building the BCP Business Continuity Planning.',
      image: 'assets/images/design.jpg'
    },
    {
      step: 4,
      title: 'Build & Deployment',
      description:
        'Pre-sales team will collect information contacting customer for the technical side solution and all initial discussion with customer for the data collection and will get ready for deployment along with SOW document will be prepared.',
      image: 'assets/images/build.jpg'
    },
    {
      step: 5,
      title: 'Service Delivery',
      description:
        'Pre-sales team will collect information contacting customer for the technical side solution and all initial discussion with customer for the data collection and will get ready for deployment along with SOW document will be prepared.',
      image: 'assets/images/service.jpg'
    }
  ];

services: ServiceItem[] = [

   {
      title: 'Managed Backup as a Service',
      points: [
        'Offers comprehensive backup solutions that encompass automated data protection, continuous monitoring, and recovery services, all managed by experts to guarantee data security and reliability.',
        'Our platform allows for the configuration of backups for virtual machines, hypervisors, and physical machines, all from a single console, ensuring easy management and accurate reporting.',
        'A detailed overview of the setup and architecture for our backup solutions will be provided during the knowledge transfer (KT) session.'
      ],
      image: 'assets/images/manage-backup.jpg'
    },
     {
      title: 'Endpoint Backup as a Service',
      points: [
        'UBX provides automated, secure backup solutions for endpoint devices like laptops, desktops, and Macs, with flexible options for local HDD, cloud storage, and S3 storage.',
        'Backup configurations are customized to address specific security and network needs, ensuring optimal bandwidth and resource utilization for maximum efficiency.'
      ],
      image: 'assets/images/endpoint.jpg',
       reverse: true
    },
    {
      title: 'Off-site Backup as a Service',
      points: [
        'Offers secure remote data storage and backup solutions, ensuring data protection and rapid recovery during disasters, with comprehensive security and continuous monitoring for stored backups.',
        'Customers can perform point-in-time restorations to recover files, folders, or entire machines to the exact moment of a disaster based on their needs.'
      ],
      image: 'assets/images/cloud-backup.jpg'
    },
    {
      title: 'Disaster Recovery as a Service',
      points: [
        'UBX provides a cloud-based solution for rapid recovery of data, applications, and IT infrastructure after disasters, minimizing downtime and data loss while effectively combating ransomware and external threats.',
        'Our team of experts and certified engineers ensures swift resolution of downtime, helping to restore your environment efficiently.'
      ],
      image: 'assets/images/endpoint.jpg',
      reverse: true
    },
    {
      title: 'Backup as a Service for Microsoft 365',
      points: [
        'UBX delivers automated, cloud-based backup and recovery solutions for Microsoft 365 data, encompassing emails, files, and collaboration tools, ensuring robust data protection and accessibility.',
        'With our multipoint restoration feature, customers can easily restore their mailbox and OneDrive data to specific dates for audit purposes.'
      ],
      image: 'assets/images/m365-backup.jpg'
    }
  ];
}
