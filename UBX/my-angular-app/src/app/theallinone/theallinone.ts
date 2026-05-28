import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Customresuccess } from '../customresuccess/customresuccess';
interface Layer {
  title: string;
  image: string;
}
export interface UbxLayer {
  no: string;
  title: string;
  image: string;     // dynamic image
  points: string[];
  p:string,
  capability: string;
  open: boolean;     // 👈 toggle state (open / close)
}
@Component({
  selector: 'app-theallinone',
  imports: [CommonModule,Customresuccess],
  standalone: true,
  templateUrl: './theallinone.html',
  styleUrl: './theallinone.css',
})

export class Theallinone {
  displayedImageIndex: any;
    
   // image shown on right
  ngOnInit() {
    
    this.layersGET.forEach(layer => layer.open = false);

  // Default image (first one)
  this.displayedImageIndex = 0;
  //this.layersGET[0].open = true;
}
bannerImage = 'assets/images/all_in_one.jpg';
features = [
  { title: 'Immutable by Design', icon: 'bi-cloud-check' },
  { title: 'Instant Recovery', icon: 'bi-shield-check' },
  { title: 'Cloud DR Built In', icon: 'bi-gear' },
  { title: 'Security Embedded', icon: 'bi-currency-dollar' },
];
 overview = {
    title: 'OVERVIEW',
    description: `The overview section includes a strong visual—either an image or a short video—along with a concise single-paragraph description.`,
    description2: `UBX Recovery Pod is a fully integrated backup and disaster recovery platform combining hardware, software, cloud, immutability, cybersecurity, and 24×7 management into a single solution.`,
     description3: `Powered by Veeam and secured by UBX Cloud, it protects every workload—datacenters, remote offices, SaaS apps, and public cloud instances—with instant recovery, ransomware-proof storage, built-in cloud failover, and zero operational complexity.`
  };

   ubxCards  = [
    {
      title: 'Multi-Layer Ransomware Immunity',
      desc: 'SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted.SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted.',
      image: 'assets/images/card1.jpg',
        defaultOpen: true
    },
    {
      title: 'Instant VM Recovery',
      desc: 'Recover VMs instantly to minimize downtime during outages.SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted.',
      image: 'assets/images/card2.jpg'
    },
    {
      title: 'Security Built-In, Not Added Later',
      desc: 'End-to-end security architecture from day one.SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted.',
      image: 'assets/images/card3.jpg'
    },
    {
      title: 'Zero CapEx, Fully Managed',
      desc: 'No upfront infrastructure cost. Fully managed solution.SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted.',
      image: 'assets/images/card4.png'
    },
    {
      title: 'Predictable & Hassle-Free Operations',
      desc: 'Simple, consistent operations with predictable outcomes.SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted.',
      image: 'assets/images/card5.jpg'
    }
  ];

  
   layers: Layer[] = [
    { title: 'Backup & Recovery Engine (Software Layer)', image: '/assets/images/back_security.jpg' },
    { title: 'Immutability & Data Resilience (Protection Layer)', image: '/assets/images/immutability.jpg' },
    { title: 'Security Stack (Defense Layer)', image: '/assets/images/securiry_stack.jpg' },
    { title: 'Cloud DR Services (Continuity Layer)', image: '/assets/images/cloud_dr.jpg' },
    { title: 'Fully Managed Operations (Service Layer)', image: '/assets/images/fully_managed.jpg' },
  ];

   items = [
    {
      title: 'Application Models',
      description:
        'UBX Cloud Delivers Measurable, Strategic Benefits That Extend Beyond Backup—Empowering Resilience, Governance, Security, And Operational Confidence Across Your Entire Environment'
    },
    {
      title: 'Pricing RP',
      description:
        'UBX Cloud Delivers Measurable, Strategic Benefits That Extend Beyond Backup—Empowering Resilience, Governance, Security, And Operational Confidence Across Your Entire Environment'
    },
    {
      title: 'Snapshot RP',
      description:
        'UBX Cloud Delivers Measurable, Strategic Benefits That Extend Beyond Backup—Empowering Resilience, Governance, Security, And Operational Confidence Across Your Entire Environment'
    },
    {
      title: 'Customer Stories',
      description:
        'UBX Cloud Delivers Measurable, Strategic Benefits That Extend Beyond Backup—Empowering Resilience, Governance, Security, And Operational Confidence Across Your Entire Environment'
    }
  ];


   activeIndex: number = 0;

 
  layersGET: UbxLayer[] = [
  {
    no: '01',
    title: 'Hardware Appliance',
    image: 'assets/images/ubx-cloud_1.jpg',
     p:  'Enterprise-grade system engineered for performance and reliability',
    points: [
     
      'High-performance CPU & RAM',
      'Storage configurations: 24 TB / 64 TB / 96 TB',
      'SSD-powered instant-recovery landing zone',
      'Immutable SAN snapshot layer',
      'Redundant power, cooling, and network paths',
      '1G / 10G / dedicated management ports'
    ],
    capability: 'Ultra-fast local backup and lightning-quick VM restore',
    open: false
  },
  {
    no: '02',
    title: 'Backup & Recovery Engine',
    p: 'A hardened, pre-tuned backup environment:',
    image: 'assets/images/ubx-cloud_2.jpg',
    points: [
     'Zero-trust hardened Linux OS',
      'Veeam-powered backup engine (proxy + repository + instant recovery)',
      'Policy-driven backup scheduling and retention',
      'Full indexing, search, and instant-boot support'
    ],
    capability: 'Highly reliable backups with VM recovery in minutes',
    open: false
  },
  {
    no: '03',
    title: 'Immutability & Data Resilience',
    image: 'assets/images/ubx-cloud.jpg',
    p: 'Local immutable SAN snapshots',
    points: [
     
      'Cloud immutable S3 object storage',
      'Dual-layer ransomware-proof backup design'
    ],
    capability:
      'Backups cannot be deleted, altered, or encrypted — even with admin access',
    open: false
  },
  {
    no: '04',
    title: 'Security Stack',
    image: 'assets/images/ubx-cloud_3.jpg',
    p: 'Full-spectrum security built into the platform:',
    points: [
      'CrowdStrike Falcon EDR for endpoint protection',
      'ThreatLocker Zero Trust for application and storage control',
      'SIEM for logs, anomalies, and audit trails',
      'XDR for cross-platform threat correlation'
    ],
    capability:
      'End-to-end layered security from the appliance to the cloud',
    open: false
  },
  {
    no: '05',
    title: 'Cloud DR Services',
    image: 'assets/images/ubx-cloud_4.jpg',
    p: 'Integrated cloud resilience and failover:',
    points: [
      'Off-site immutable object storage',
      'UBX Cloud compute for rapid failover',
      'Automated DR replication and failback workflows',
      'Multi-site recovery options'
    ],
    capability:
      'Business continuity with seamless cloud disaster recovery',
    open: false
  },
  {
    no: '06',
    title: 'Fully Managed Operations',
    image: 'assets/images/ubx-cloud_5.jpg',
      p:  'Complete, hands-off management by UBX',
    points: [
     '24×7 monitoring and alerting',
      'Backup job creation, tuning, and testing',
      'Patch management and software updates',
      'Security audits and platform hardening',
      'Compliance-ready DR testing and reporting'
    ],
    capability:
      'Always-on resilience with zero operational overhead for the customer',
    open: false
  }
];


     heading = 'Why UBX Recovery Pod';
  
 cards = [
  {
    title: 'Multi-Layer Ransomware Immunity',
    desc: 'SAN immutability + S3 immutability ensure your backups can never be deleted, altered, or encrypted — even during a full-scale attack.',
    image: 'assets/images/ransomware-immunity.jpg'
  },
  {
    title: 'Instant VM Recovery',
    desc: 'Run mission-critical workloads instantly from the SSD-accelerated landing zone, reducing downtime from hours to seconds.',
    image: 'assets/images/instant-vm-recovery.jpg'
  },
  {
    title: 'Built-In Cloud DR',
    desc: 'Enjoy automated replication and one-click failover to UBX Cloud for seamless disaster recovery and uninterrupted operations.',
    image: 'assets/images/cloud-dr.jpg'
  },
  {
    title: 'Security Built-In, Not Added Later',
    desc: 'CrowdStrike EDR, ThreatLocker Zero Trust, SIEM, and XDR provide complete protection for endpoints, backup data, and the Recovery Pod environment.',
    image: 'assets/images/security-built-in.jpg'
  },
  {
    title: 'Zero CapEx, Fully Managed',
    desc: 'UBX manages everything — monitoring, patching, updates, security, testing, and hardware replacement — so you operate without overhead.',
    image: 'assets/images/zero-capex.jpg'
  },
  {
    title: 'Multi-Layer Ransomware Protection',
    desc: 'Advanced immutability and layered defenses ensure backups remain safe and recoverable even during sophisticated cyber attacks.',
    image: 'assets/images/ransomware-protection.jpg'
  }
];

 setActive(index: number): void {
  this.activeIndex = this.activeIndex === index ? -1 : index;
}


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

}
