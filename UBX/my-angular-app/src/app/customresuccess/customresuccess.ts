import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-customresuccess',
  imports: [CommonModule],
  templateUrl: './customresuccess.html',
  styleUrl: './customresuccess.css',
})
export class Customresuccess {
    successList = [
    {
      image: 'assets/images/story-1.jpg',
      challenge: 'On-prem servers were costly and caused frequent downtime',
      solution: 'Migrated ERP and CRM systems to our cloud platform',
      outcome: '40% cost reduction with stable monthly billing'
    },
    {
      image: 'assets/images/story-2.jpg',
      challenge: 'On-prem servers were costly and caused frequent downtime',
      solution: 'Migrated ERP and CRM systems to our cloud platform',
      outcome: '40% cost reduction with stable monthly billing'
    },
    {
      image: 'assets/images/story-3.jpg',
      challenge: 'On-prem servers were costly and caused frequent downtime',
      solution: 'Migrated ERP and CRM systems to our cloud platform',
      outcome: '40% cost reduction with stable monthly billing'
    }
  ];
}
