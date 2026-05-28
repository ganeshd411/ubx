import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Customresuccess } from '../customresuccess/customresuccess';

@Component({
  selector: 'app-continous',
  imports: [CommonModule,Customresuccess],
   standalone: true,
  templateUrl: './continous.html',
  styleUrl: './continous.css',
})
export class Continous {
bannerImage = 'assets/images/continous.jpg';
features = [
  { title: 'Expert Deployment', icon: 'bi-cloud-check' },
  { title: 'Proven Architecture', icon: 'bi-shield-check' },
  { title: 'Immutable Protection', icon: 'bi-gear' },
  { title: '24/7 Enterprise Support', icon: 'bi-currency-dollar' },
];

overview = {
    title: 'The Architecture of Resilience: <br> Powered by Veeam',
    description: `In a world where downtime is measured in reputation rather than just minutes, "backing up" is no longer enough. At UBX we move you beyond traditional data recovery and into a state of Total Continuity. Leveraging the industry-leading power of Veeam, we architect a living ecosystem that ensures your critical operations remain always-on, always-protected, and always-recoverable, regardless of the threat.`,
    description2: `Our approach transforms your infrastructure into a foundation of certainty. By combining Veeam’s elite orchestration—such as instant recovery and automated validation—with our proactive 24/7 oversight, we eliminate the gap between disruption and resumption. We don’t just protect your data; we engineer your business to be unbreakable, giving you the freedom to innovate while we guard your digital legacy.`,
      };


       heading = 'VeeaM Cloud ServicesPowered by UBX Cloud Section';
  subHeading = 'The Architecture of Resilience: Business Continuity Services';

  cards = [
  {
    title: 'Enterprise Continuity Architecture',
    desc: 'A complete architectural blueprint for your resilience strategy—covering Veeam deployment, implementation, and rigorous system validation.',
    image: 'assets/images/performance_new.jpg'
  },
  {
    title: 'Managed Continuity Operations 24/7',
    desc: 'Proactive oversight of your data protection layers, ensuring constant monitoring, reporting, and immediate remediation.',
    image: 'assets/images/costs_new.jpg'
  },
  {
    title: 'Ransomware-Proof Immutable Vaults',
    desc: 'Strategic, off-site S3 storage featuring air-gapped isolation and immutable locks to ensure your recovery point is always untouchable.',
    image: 'assets/images/security_new.jpg'
  },
  {
    title: 'Distributed Workforce Protection',
    desc: 'Ensuring continuity for the hybrid office with automated backups for laptops and desktops across all user devices.',
    image: 'assets/images/global_new.jpg'
  },
  {
    title: 'SaaS & Cloud Workspace Recovery',
    desc: 'Total protection for your collaborative core, providing granular recovery for Microsoft 365, Teams, and SharePoint data.',
    image: 'assets/images/continuity_new.jpg'
  },
  {
    title: 'Automated Disaster Recovery (DRaaS)',
    desc: 'The ultimate failover engine—engineered for near-zero RPO/RTO with automated testing cycles to ensure your business is always ready.',
    image: 'assets/images/support_new.jpg'
  }
];



benefits = [
  {
    icon: 'fa-clock',
    title: 'Maximum Uptime Guarantee',
    desc: 'Transition from "data recovery" to "business resumption" with failover automation that brings your critical services back online in minutes.'
  },
  {
    icon: 'fa-shield',
    title: 'Total Ransomware Immunity',
    desc: 'Eliminate the threat of digital extortion with immutable storage locks that prevent anyone—inside or outside—from altering your backups.'
  },
  {
    icon: 'fa-file-text',
    title: 'Regulatory & Audit Readiness',
    desc: 'Meet strict data-preservation mandates of RBI, ISO 27001, and GDPR with built-in compliance reporting and verified testing logs.'
  },
  {
    icon: 'fa-cogs',
    title: 'Operational Focus',
    desc: 'Shift the burden of 24/7 monitoring to us, allowing your core team to focus on growth while we guard your digital legacy.'
  },
  {
    icon: 'fa-globe',
    title: 'Geographic Sovereignty',
    desc: 'Protect against regional disasters with multi-region storage, ensuring your data is physically distributed and always accessible.'
  },
  {
    icon: 'fa-line-chart',
    title: 'Cost Certainty',
    desc: 'Replace catastrophic costs of unplanned downtime with a transparent, predictable OpEx model for all your continuity needs.'
  }
];



 awards = [
    {
      img: 'assets/images/award-3.jpg',
      title: 'Best Innovative Partner of the Year – 2024',
       height: 92
    },
    {
      img: 'assets/images/5_VCSPS.svg',
      title: 'One of the first 5 VCSPs in North America',
       height: 90
    },
    {
      img: 'assets/images/award-2.jpg',
      title: 'The first and only Platinum VCSP Partner in APJ (2019)',
       height: 88
    },
    {
      img: 'assets/images/award-1.svg',
      title: 'The backbone for Veeam Backup in India',
       height: 91
    },
    {
      img: 'assets/images/Platinum_VSCSP.svg',
      title: 'Platinum VCSP Partner in APJ (2019)',
       height: 91
    }
  ];

   useCases = [
    {
      title: 'Immutable, Ransomware-Proof Resilience',
      useCase:
        'A financial institution facing repeated ransomware attempts required a backup architecture that prevented encryption or deletion of data.',
      outcome:
        'Backups remained fully intact after two attempted breaches. Business continuity preserved.'
    },
    {
      title: 'Rapid, Verified Recovery',
      useCase:
        'A large manufacturing ERP system experienced a storage array failure impacting critical workloads.',
      outcome:
        'Downtime reduced from 3 hours to 10 minutes. Production continued without disruption.'
    },
    {
      title: 'Reduced Operational Load',
      useCase:
        'A SaaS provider with a small internal IT team struggled to manage backup jobs, alerts, and DR testing.',
      outcome:
        'IT workload reduced by 70% and all compliance-related backup functions were managed by UBX 24×7.'
    },
    {
      title: 'Improved Governance & Compliance',
      useCase:
        'A healthcare organization needed HIPAA-aligned backup retention, encryption, and audit-ready logging.',
      outcome:
        'Client passed compliance audits with zero backup-related findings.'
    },
    {
      title: 'Unified Protection Across All Environments',
      useCase:
        'A global enterprise running workloads across VMware, Azure, AWS, and Microsoft 365 required consistent protection.',
      outcome:
        'Single-pane visibility, consistent SLAs, and simplified operations globally.'
    },
    {
      title: 'Predictable, Zero-CapEx Financial Model',
      useCase:
        'A mid-size enterprise replacing aging backup hardware wanted to avoid upfront investments.',
      outcome:
        'OpEx-based predictable pricing with no new hardware costs.'
    }
  ];
}
