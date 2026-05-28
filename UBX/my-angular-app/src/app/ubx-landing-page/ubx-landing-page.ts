import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-ubx-landing-page',
  imports: [CommonModule],
  templateUrl: './ubx-landing-page.html',
  styleUrl: './ubx-landing-page.css',
})
export class UbxLandingPage {
stats = [
  {
    value: '5000+',
    title: 'Veeam Deployments',
    color: 'purple'
  },
  {
    value: '99.9%',
    title: 'Deployment Success Rate',
    color: 'green'
  },
  {
    value: '<30',
    title: 'Average Deployment Time',
    color: 'cream'
  },
  {
    value: '100%',
    title: 'Customer Satisfaction',
    color: 'blue'
  }
];


  overview = {
    title: 'About the Service',
    description: `Our team of certified Veeam professionals ensures top-notch deployment services. We prioritize understanding and fulfilling each customers unique requirements. With extensive experience since the inception of Veeam software, UBX Cloud has mastered the complexities of Veeam deployment. Proven Track Record have successfully executed numerous deployment projects in USA and India, making us the go-to experts in this Veeam deployment.`,
    };


   heading = 'Flexible Deployment Models for Enterprise Continuity';

subHeading =
  'Each deployment model is engineered to deliver predictable recovery outcomes — ensuring your business can restore critical services quickly, securely, and with operational confidence';

cards = [
  {
    title: 'On-Premises Deployment',
    desc: 'Our sales team will approach you for the initial talk about the solution with the customer to collect the initial standpoint of requirement of solution',
    image: 'assets/images/onpremises.jpg'
  },
  {
    title: 'Hybrid Backup Deployment',
    desc: 'Local backups combined with secure off-site replication to UBX Cloud or public cloud for disaster recovery readiness',
    image: 'assets/images/hybrid-backup.jpg'
  },
  {
    title: 'Cloud-Native Deployment',
    desc: 'Backup architecture designed specifically to protect workloads running in AWS, Azure, or Google Cloud environments',
    image: 'assets/images/cloud-native.jpg'
  },
  {
    title: 'Managed Backup Platform',
    desc: 'UBX hosts or operates the backup infrastructure with continuous monitoring, lifecycle management, and recovery support',
    image: 'assets/images/managed-backup.jpg'
  },
  {
    title: 'Disaster Recovery Deployment',
    desc: 'Replication-based standby environments built in UBX Cloud or public cloud to enable rapid failover during outages',
    image: 'assets/images/disaster-recovery.jpg'
  },
  {
    title: 'Multi-Site Protection Deployment',
    desc: 'Centralized backup architecture designed to protect workloads across multiple branch offices, plants, or regional data centers',
    image: 'assets/images/multi-site.jpg'
  }
]; 

features = [
  {
    title: 'Virtual Platforms',
    description:
      'VMware · Hyper-V · Nutanix AHV · RHV · KVM',
    icon: 'bi-hdd-network'
  },
  {
    title: 'Physical Servers',
    description:
      'Windows · Linux · UNIX · Bare-metal systems',
    icon: 'bi-pc-display'
  },
  {
    title: 'Public Cloud',
    description:
      'AWS · Microsoft Azure · Google Cloud',
    icon: 'bi-cloud'
  },
  {
    title: 'SaaS Platforms',
    description:
      'Microsoft 365 · Exchange · OneDrive · SharePoint · Teams',
    icon: 'bi-grid'
  },
  {
    title: 'Object Storage',
    description:
      'AWS S3 · Azure Blob · Google Cloud Storage · Wasabi · MinIO',
    icon: 'bi-database'
  },
  {
    title: 'Databases & Enterprise Apps',
    description:
      'SQL Server · Oracle · SAP HANA · PostgreSQL · MongoDB · Active Directory',
    icon: 'bi-server'
  }
];
 

steps = [
  {
    number: '1',
    title: 'Business Priorities'
  },
  {
    number: '2',
    title: 'Recovery Objectives (RTO/RPO)'
  },
  {
    number: '3',
    title: 'Backup Architecture Design'
  },
  {
    number: '4',
    title: 'Storage + Cloud + Security Layers'
  },
  {
    number: '5',
    title: 'Validated Recovery Capability'
  }
];

stepsget = [
  {
    number: 1,
    title: 'Business <br> Priorities'
  },
  {
    number: 2,
    title: 'Recovery Objectives <br> (RTO/RPO)'
  },
  {
    number: 3,
    title: 'Backup Architecture <br> Design'
  },
  {
    number: 4,
    title: 'Storage + Cloud + <br> Security Layers'
  },
  {
    number: 5,
    title: 'Validated Recovery <br> Capability'
  }
];


cardsget = [
  {
    title: 'Workload-Aligned Protection',
    desc: 'Critical applications are prioritized to support appropriate recovery sequencing and storage performance',
    image: 'assets/images/workload_protection.jpg'
  },
  {
    title: 'Compliance-Aware Data Placement',
    desc: 'Backup repositories and cloud tiers are structured to meet residency, retention, and governance requirements.',
    image: 'assets/images/compliance_data.jpg'
  },
  {
    title: 'Network-Optimized Recovery Paths',
    desc: 'Bandwidth and latency factors are incorporated to support reliable off-site restoration during disruptions.',
    image: 'assets/images/network_recovery.jpg'
  },
  {
    title: 'Standardized Deployment Frameworks',
    desc: 'Where speed and consistency are required, pre-engineered models such as Veeam-in-a-Box enable faster implementation.',
    image: 'assets/images/deployment_framework.jpg'
  },
  {
    title: 'Cyber-Resilient Storage Design',
    desc: 'Immutable storage options and hardened repositories are integrated when enhanced ransomware protection is needed',
    image: 'assets/images/storage_design.jpg'
  }
];


stepsnew = [
  {
    number: '1',
    title: 'Workload Enablement',
    desc: 'Gradual onboarding across infrastructure layers'
  },
  {
    number: '2',
    title: 'Security Hardening',
    desc: 'Implementation of protection and access controls'
  },
  {
    number: '3',
    title: 'Recovery Testing',
    desc: 'Validation of backup and restore performance'
  },
  {
    number: '4',
    title: 'Knowledge Transfer',
    desc: 'Operational documentation and team training'
  },
  {
    number: '5',
    title: 'Managed Operations (Optional)',
    desc: 'Transition to monitoring and lifecycle support'
  }
];

cardsnew = [
  {
    title: 'Phased Workload Onboarding',
    desc: 'Protection is introduced gradually across virtual, physical, and cloud environments to minimize operational risk.',
    image: 'assets/images/implementation_1.jpg'
  },
  {
    title: 'Security & Platform Hardening',
    desc: 'Encryption, access governance, and repository protection controls strengthen overall backup security posture.',
    image: 'assets/images/implementation_2.jpg'
  },
  {
    title: 'Performance & Recovery Validation',
    desc: 'Backup throughput and restoration workflows are tested to confirm alignment with defined recovery objectives.',
    image: 'assets/images/implementation_3.jpg'
  },
  {
    title: 'Operational Enablement',
    desc: 'Documentation and administrator training support confident day-to-day platform management.',
    image: 'assets/images/implementation_4.jpg'
  }
];


recoverySteps = [
  {
    number: 1,
    title: 'Latest Failover <br> Test Status'
  },
  {
    number: 2,
    title: 'Backup Integrity <br> Verification'
  },
  {
    number: 3,
    title: 'Recovery Time <br> Alignment'
  }
];

validationCards = [
  {
    title: 'Application Recovery Testing',
    desc: 'Controlled restores verify database integrity and service functionality.',
    image: 'assets/images/recovery_testing.jpg'
  },
  {
    title: 'Failover Scenario Simulation',
    desc: 'VM recovery workflows are tested to validate sequencing and restoration timelines',
    image: 'assets/images/failover_simulation.jpg'
  },
  {
    title: 'Backup Integrity Verification',
    desc: 'Automated checks ensure restore points remain usable and corruption risks are identified early.',
    image: 'assets/images/integrity_verification.jpg'
  },
  {
    title: 'Recovery Runbook Preparation',
    desc: 'Documented procedures enable coordinated response during live incidents',
    image: 'assets/images/runbook_preparation.jpg'
  }
];


operationsSteps = [
  {
    number: 1,
    title: 'Continuous <br> Monitoring'
  },
  {
    number: 2,
    title: 'Lifecycle <br> Governance'
  },
  {
    number: 3,
    title: 'Compliance <br> Reporting'
  },
  {
    number: 4,
    title: 'Recovery Standby <br> Readiness'
  }
];

operationalFocusCards = [
  {
    title: '24×7 Monitoring & Issue Resolution',
    desc: 'Continuous visibility into backup health and storage performance',
    image: 'assets/images/operations_monitoring.jpg'
  },
  {
    title: 'Lifecycle Optimisation',
    desc: 'Platform updates, configuration tuning, and periodic health reviews.',
    image: 'assets/images/lifecycle_optimisation.jpg'
  },
  {
    title: 'Compliance & Readiness Reporting',
    desc: 'Structured reporting to support audits and governance reviews.',
    image: 'assets/images/compliance_reporting.jpg'
  },
  {
    title: 'Prepared Recovery Infrastructure',
    desc: 'Optional standby recovery environments maintained for rapid restoration.',
    image: 'assets/images/recovery_infrastructure.jpg'
  }
];
}
