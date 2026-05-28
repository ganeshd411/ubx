import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Experiencecomponent } from '../experiencecomponent/experiencecomponent';
import { Customresuccess } from '../customresuccess/customresuccess';

@Component({
  selector: 'app-service-2',
  imports: [CommonModule,Experiencecomponent,Customresuccess],
  templateUrl: './service-2.html',
   standalone: true,
  styleUrl: './service-2.css',
})
export class Service2 {
 overview = {
    title: 'End-to-End Cyber Protection& Incident Support',
    description: `UBX delivers enterprise cyber security services covering threat visibility, continuous monitoring, incident response, remediation, and compliance. Our expert security operations team works as an extension of your organization to protect your business 24/7`,
    };


      migrateReasons = [
    {
      title: 'Lack of 24/7 monitoring',
      icon: 'assets/images/cross.png'
    },
    {
      title: 'Limited internal security expertise',
      icon: 'assets/images/cross.png'
    },
    {
      title: 'Increasing regulatory requirements',
      icon: 'assets/images/cross.png'
    },
    {
      title: 'Rising financial and reputational risk from breaches',
      icon: 'assets/images/cross.png'
    }
  ];

   capabilities = [
    {
      title: 'Managed Detection & Response (MDR)',
      description: 'Continuous monitoring, advanced detection, and rapid response delivered through 24/7 security operations.',
      items: [
        '24/7 SOC Monitoring',
        'XDR & SIEM-Based Detection',
        'Threat Investigation and Alert Triage',
        'Incident Escalation and Handling'
      ]
    },
    {
      title: 'Incident Response & Breach Support',
      description: 'When an incident occurs, speed and precision matter. UBX helps contain, investigate, and recover from security breaches',
      items: [
        'Active Incident Containment',
        'Digital Forensics',
        'Breach Advisory & Documentation',
        'Recovery Coordination'
      ]
    },
    {
      title: 'Cyber Risk & Compliance',
      description: 'We help organizations reduce risk and meet regulatory requirements through structured security governance',
      items: [
        'Security Risk Assessments',
        'Compliance Framework Implementation',
        'Policy and Control Development',
        'Continuous Compliance Monitoring'
      ]
    },
    {
      title: 'Cyber Remediation & Hardening',
      description: 'Strengthening your environment after incidents or assessments to prevent future attacks.',
      items: [
        'Vulnerability Remediation',
        'Patch Management',
        'Malware Eradication',
        'System & Infrastructure Hardening'
      ]
    },
    {
      title: 'Threat Visibility & Monitoring',
      description: 'Full visibility across your environment to detect abnormal behavior and emerging threats',
      items: [
        'Log Monitoring',
        'Threat Intelligence Integration',
        'Behavior Analytics',
        'Security Dashboards & Reporting'
      ]
    }
  ];


    benefits = [
    {
      title: 'Minimal Downtime',
      icon: 'assets/images/security-icon-benifits.png',
      description:
        "Office ipsum you must be muted. Crank underlying zoom solutions boardroom barn invite cross. Feelers roll parking next supervisor. Management high-level cloud closer game pin unlock stop without vendor. Know unlock work performance game six decisions files picture another. First in emails time involved encourage productive quarter. Us diarize important calculator management better strategies. Closest stronger crank shark cause well. Every 4-blocker box offline box you're. Management teams will email message. Day dogpile don't goto algorithm gmail well synergy tentative.",
      points: [
        'Phased Migration Strategy',
        'Live Replication',
        'Rollback Mechanisms',
        'Real-World Case Example'
      ],
      open: true
    },
    {
      title: 'Secure Transition',
      icon: 'assets/images/security-icon-benifits.png',
    description:
        "Office ipsum you must be muted. Crank underlying zoom solutions boardroom barn invite cross. Feelers roll parking next supervisor. Management high-level cloud closer game pin unlock stop without vendor. Know unlock work performance game six decisions files picture another. First in emails time involved encourage productive quarter. Us diarize important calculator management better strategies. Closest stronger crank shark cause well. Every 4-blocker box offline box you're. Management teams will email message. Day dogpile don't goto algorithm gmail well synergy tentative.",
      points: [
        'Phased Migration Strategy',
        'Live Replication',
        'Rollback Mechanisms',
        'Real-World Case Example'
      ],
      open: false
    },
    {
      title: 'Support & documentation',
      icon: 'assets/images/security-icon-benifits.png',
      description:
        "Office ipsum you must be muted. Crank underlying zoom solutions boardroom barn invite cross. Feelers roll parking next supervisor. Management high-level cloud closer game pin unlock stop without vendor. Know unlock work performance game six decisions files picture another. First in emails time involved encourage productive quarter. Us diarize important calculator management better strategies. Closest stronger crank shark cause well. Every 4-blocker box offline box you're. Management teams will email message. Day dogpile don't goto algorithm gmail well synergy tentative.",
     points: [
        'Phased Migration Strategy',
        'Live Replication',
        'Rollback Mechanisms',
        'Real-World Case Example'
      ],
      open: false
    },
     {
      title: 'Future-ready infrastructure',
      icon: 'assets/images/security-icon-benifits.png',
      description:
        "Office ipsum you must be muted. Crank underlying zoom solutions boardroom barn invite cross. Feelers roll parking next supervisor. Management high-level cloud closer game pin unlock stop without vendor. Know unlock work performance game six decisions files picture another. First in emails time involved encourage productive quarter. Us diarize important calculator management better strategies. Closest stronger crank shark cause well. Every 4-blocker box offline box you're. Management teams will email message. Day dogpile don't goto algorithm gmail well synergy tentative.",
     points: [
        'Phased Migration Strategy',
        'Live Replication',
        'Rollback Mechanisms',
        'Real-World Case Example'
      ],
      open: false
    }
  ];

  toggle(index: number) {
    this.benefits[index].open = !this.benefits[index].open;
  }

  features = [
    {
      title: 'Security as a Continuous Operation',
      description:
        'UBX does not treat cybersecurity as a one-time project. Our services operate continuously, providing ongoing monitoring, detection, response, and improvement to keep your defenses aligned with evolving threats.',
      icon: 'bi-shield-lock'
    },
    {
      title: 'Experienced Security Specialists',
      description:
        'Our team includes skilled security analysts and engineers experienced in handling real-world threats, incident response, and enterprise environments. We combine operational expertise with structured security practices.',
      icon: 'bi-people'
    },
    {
      title: 'Integrated Detection & Response Approach',
      description:
        'Rather than isolated tools, UBX delivers a connected security model where visibility, detection, response, and remediation work together. This reduces blind spots and accelerates threat containment.',
      icon: 'bi-diagram-3'
    },
    {
      title: 'Rapid Incident Handling',
      description:
        'When security incidents occur, speed matters. UBX follows structured response procedures designed to minimize disruption, limit impact, and restore operations efficiently.',
      icon: 'bi-lightning'
    },
    {
      title: 'Compliance-Aligned Security',
      description:
        'Security and compliance go hand in hand. UBX helps organizations align with industry frameworks and maintain governance, reduce regulatory risk while strengthening protection.',
      icon: 'bi-clipboard-check'
    },
    {
      title: 'Continuous Security Improvement',
      description:
        'Insights from monitoring and incidents are used to enhance defenses, improve configurations, and reduce future exposure. Your security posture strengthens over time, not just at deployment.',
      icon: 'bi-arrow-repeat'
    }
  ];
}
