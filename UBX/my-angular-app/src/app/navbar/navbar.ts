import { CommonModule } from '@angular/common';
import { Component, HostListener, OnInit } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterModule } from '@angular/router';
import { Modalcomponet } from '../modalcomponet/modalcomponet';

@Component({
  selector: 'app-navbar',
  imports: [RouterModule ,CommonModule,Modalcomponet  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})

export class Navbar implements OnInit {
  isScrolled = false;
  isDarkRoute = false;
  logoSrc = 'assets/images/logo.png';
    logoSrcDarklogo = 'assets/images/logo-dark.png';
  currentUrl = '';

  showModalComponent = false;

  openPopupComponent() {
    this.showModalComponent = true;
  }

  mobileView: 'main' | 'cloud' | 'services' = 'main';

openCloud() {
  this.mobileView = 'cloud';
}

openServices() {
  this.mobileView = 'services';
}

goBack() {
  this.mobileView = 'main';
}

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled = window.pageYOffset > 20;

    if (this.isScrolled) {
      this.isDarkRoute = false;
      this.logoSrc = 'assets/images/logo.png'; // revert logo if needed
    } else {
      // Apply else logic only for specific routes
      if (
        this.currentUrl.includes('offerings') ||
        this.currentUrl.includes('cyber-security') ||
        this.currentUrl.includes('cr-service')||
        this.currentUrl.includes('ubx-landing')||
        this.currentUrl.includes('payment-enquery')
      ) {
        this.logoSrc = 'assets/images/logo-dark.png';
        this.isDarkRoute = true;
      }
    }
  }

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.currentUrl = event.urlAfterRedirects;

        this.isDarkRoute =
          this.currentUrl.includes('offerings') ||
          this.currentUrl.includes('cyber-security') ||
          this.currentUrl.includes('cr-service');

        // Set logo
        this.logoSrc = this.isDarkRoute
          ? 'assets/images/logo-dark.png'
          : 'assets/images/logo.png';
      }
    });
  }
}