import { Component, ElementRef, HostListener, QueryList, Renderer2, ViewChild, ViewChildren } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { CommonModule } from '@angular/common';
import { PageHeadingsDirective } from '../page-headings';
import { Experiencecomponent } from '../experiencecomponent/experiencecomponent';
import { Paymentenquery } from '../paymentenquery/paymentenquery';
import { RouterModule } from '@angular/router';
declare var bootstrap: any;
@Component({
  selector: 'app-body',
  imports: [Navbar,CommonModule,PageHeadingsDirective,Experiencecomponent ,Paymentenquery,RouterModule],
  templateUrl: './body.html',
  styleUrl: './body.css',
  standalone: true,
})
export class Body {
 
    isScrolled = false;

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.isScrolled = window.scrollY > 100;
  }
@ViewChild('heroVideo') videoRef!: ElementRef<HTMLVideoElement>;
@ViewChildren('heading') headings!: QueryList<ElementRef>;
constructor(private renderer: Renderer2) {}
 @ViewChild('carousel', { static: true }) carouselElement!: ElementRef;
   carousel: any;
@HostListener('window:scroll', [])
  onWindowScroll() {
    const viewportHeight = window.innerHeight;

    this.headings.forEach((header) => {
      const rect = header.nativeElement.getBoundingClientRect();
      
      // Control where the color change starts and ends (80% down to 20% from top)
      const start = viewportHeight * 0.8;
      const end = viewportHeight * 0.2;

      // Calculate 0 to 100 percentage
      let calc = ((start - rect.top) / (start - end)) * 100;
      const progress = Math.min(Math.max(calc, 0), 100);

      // Apply style directly to this specific heading
      this.renderer.setStyle(header.nativeElement, '--progress', `${progress}%`);
    })
  }
  cards = [
    {
      title: 'Securely Accelerate Your Workloads',
      desc: "Empower high-performance enterprise applications with FLASHSTACK Cloud's blazing-fast, secure infrastructure. Seamlessly scale compute resources while maintaining ironclad security for mission-critical workloads.",
      image: 'assets/images/card-1.jpg'
    },
    {
      title: 'Unbreakable Business Resilience',
      desc: "Achieve seamless backup, instant disaster recovery, and ransomware-proof continuity with FLASHGUARD Continuity and FLASHVAULT Recovery. Deliver near-zero downtime recovery and assured clean restores across hybrid environments.",
      image: 'assets/images/card-2.jpg'
    },
    {
      title: 'Fortify Data with Immutable Protection',
      desc: "Lock down backups and archives forever with FLASHLOCK Storage's tamper-proof, S3-compatible object storage. Ensure long-term retention, compliance, and unbreakable integrity against deletion or ransomware threats.",
      image: 'assets/images/card-3.jpg'
    },
    {
      title: "Enable Secure, Flexible Remote Productivity",
      desc: "Provide centralized, high-security virtual desktops via FLASHDESK Workspace for effortless remote and hybrid work. Centralize management, enhance data control, and deliver consistent access from any device without compromising security.",
      image: 'assets/images/card-4.jpg'
    }
  ];

   cardslist = [
    {
      title: 'FlashStack Cloud',
      desc: "High-speed enterprise cloud platform built for demanding, secure workloads. Delivers blazing performance with integrated security and scalability.",
      image: 'assets/images/flashcloud.jpg',
      routePath :'/private'
    },
    {
      title: 'Object Storage S3',
      desc: "Enterprise-grade backup and disaster recovery service powered by Veeam. Ensures unbreakable business continuity with fast failover and ransomware-resilient protection.",
      image: 'assets/images/flashvault.jpg',
       routePath :'/next-generation'
    },
    {
      title: "Business Continuity",
      desc: " All-in-one backup and disaster recovery platform featuring instant ransomware-proof recovery. Provides rapid restoration and immutable safeguards for critical data.",
      image: 'assets/images/flashrecover.jpg',
       routePath :'/continous'
    },
    {
      title: 'Recovery POD',
      desc: "Immutable S3-compatible object storage designed for secure backups and archives. Guarantees tamper-proof long-term retention with unbreakable data integrity.",
      image: 'assets/images/flashsafe.jpg',
       routePath :'/all-in-one'
    },
    {
      title: 'VDI',
      desc: "Secure, cloud-hosted virtual desktops for seamless remote and centralized access. Enables productive hybrid work with enterprise-grade security and easy management.",
      image: 'assets/images/flashsecure.jpg',
       routePath :'/secure-virtual'
    },
    
  ];
 groupedSlides: any[] = [];
 slides = [
    {
      title: 'Health Corp',
      img: 'assets/images/Cards.jpg'
    },
    {
      title: 'Fintech',
      img: 'assets/images/Cards-1.jpg'
    },
    {
      title: 'Retail',
      img: 'assets/images/Cards-2.jpg'
    },
    {
      title: 'Education',
      img: 'assets/images/Cards-4.jpg'
    },
    {
      title: 'Pharma',
      img: 'assets/images/Cards-3.jpg'
    },
     {
      title: 'E-Commerce',
      img: 'assets/images/Cards-5.jpg'
    },
    {
      title: 'Media',
      img: 'assets/images/Cards-6.jpg'
    },
    {
      title: 'Telecom',
      img: 'assets/images/Cards-7.jpg'
    }
  ];

    blogs = [
    {
      date: 'Sept 10, 2025',
      time: '8 Mins ago',
      title: 'Why AI Workloads Fail And How The Right Infrastructure Can Save Them',
      readTime: '2 mins read',
      image: 'assets/images/blog3.jpg'
    },
    {
      date: 'Sept 10, 2025',
      time: '8 Mins ago',
      title: 'Smart Manufacturing Starts With Smart Cloud Optimization',
      readTime: '4 mins read',
      image: 'assets/images/blog2.jpg'
    },
    {
      date: 'Sept 10, 2025',
      time: '8 Mins ago',
      title: 'Smart Manufacturing Starts With Smart Cloud Optimization',
      readTime: '7 mins read',
      image: 'assets/images/blog1.jpg'
    }
  ];
 
   ngOnInit() {
   // this.groupSlides(4); // 4 images per slide
  }
  activeIndex = 0;

onHover(index: number) {
  this.activeIndex = index;
}

onLeave() {
  // restore first card after hover leaves
  this.activeIndex = 0;
}

  ngAfterViewInit(): void {
     
    const video = this.videoRef.nativeElement;

    const tryPlay = () => {
      video.muted = true;
      video.play().catch(() => {});
    };

    // play when ready
    video.addEventListener('canplay', tryPlay);

    // fallback for Safari / strict browsers
    document.addEventListener('click', tryPlay, { once: true });

    // tab switch fix
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) {
        tryPlay();
      }
    });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.renderer.addClass(entry.target, 'is-active');
        } else {
          this.renderer.removeClass(entry.target, 'is-active');
        }
      });
    }, { 
      // This creates a "Safe Zone" in the middle of the screen
      // Top: -20%, Right: 0px, Bottom: -20%, Left: 0px
      rootMargin: '-20% 0px -20% 0px', 
      threshold: 0 
    });

    this.headings.forEach(h => observer.observe(h.nativeElement));
  
  }

  @ViewChild('textContainer') textContainer!: ElementRef;
  
  progress = 0;

 
   startIndex = 0;
  visibleCount = 5;
    get visibleSlides() {
    return Array.from({ length: this.visibleCount }, (_, i) =>
      this.slides[(this.startIndex + i) % this.slides.length]
    );
  }
  
 next() {
    this.startIndex = (this.startIndex + 1) % this.slides.length;
  }

  prev() {
    this.startIndex =
      (this.startIndex - 1 + this.slides.length) % this.slides.length;
  }

  expandedCard: number | null = null;
visibleContentCard: number | null = null;

onCardEnter(index: number) {
  this.expandedCard = index;

  setTimeout(() => {
    this.visibleContentCard = index;
  }, 300);
}

onContainerLeave() {
  this.expandedCard = null;
  this.visibleContentCard = null;
}

}
