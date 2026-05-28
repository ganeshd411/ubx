import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Experiencecomponent } from '../experiencecomponent/experiencecomponent';
import { Customresuccess } from '../customresuccess/customresuccess';
@Component({
  selector: 'app-service-1',
  imports: [CommonModule,Experiencecomponent,Customresuccess],
  templateUrl: './service-1.html',
  styleUrl: './service-1.css',
  standalone: true,
})
export class Service1 {
  offerings = [
    {
      title: 'Infrastructure migration',
      desc: 'Migration of Infrastructure, Applications & Data'
    },
    {
      title: 'Application migration',
      desc: 'Migration of Infrastructure, Applications & Data'
    },
    {
      title: 'Database and workload migration',
      desc: 'Migration of Infrastructure, Applications & Data'
    },
    {
      title: 'Hybrid & private cloud migration',
      desc: 'Migration of Infrastructure, Applications & Data'
    }
  ];

   migrateReasons = [
    {
      title: 'Reduce Costs',
      icon: 'assets/images/cost.png'
    },
    {
      title: 'Improve Scalability',
      icon: 'assets/images/scalability.png'
    },
    {
      title: 'Modernize Architecture',
      icon: 'assets/images/architecture.png'
    },
    {
      title: 'Increase Performance And Uptime',
      icon: 'assets/images/performance.png'
    }
  ];

  steps = [
    {
      title: 'Discovery & Assessment',
      desc: 'Analyze systems, tools, and readiness.',
      color: '#881919CC'
    },
    {
      title: 'Strategy & Planning',
      desc: 'Build migration roadmap and risk plan.',
      color: '#824511CC'
    },
    {
      title: 'Migration Execution',
      desc: 'Secure execution with minimal downtime.',
      color: '#0F7B38CC'
    },
    {
      title: 'Testing & Validation',
      desc: 'Validate performance and security.',
      color: '#0C757DCC'
    },
    {
      title: 'Support & Optimization',
      desc: 'Post-migration support and tuning.',
      color: '#232D8ACC'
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

}
