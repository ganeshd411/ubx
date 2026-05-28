import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-paymentenquery',
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './paymentenquery.html',
  styleUrl: './paymentenquery.css',
})
export class Paymentenquery  implements OnInit{
   form!: FormGroup;

  summary = {
    servers: 0,
    storage: 0,
    backup: 0,
    security: 0,
    total: 0
  };

  constructor(private fb: FormBuilder) {}

  ngOnInit(): void {

    this.form = this.fb.group({
      servers: [1],
      instanceType: [''],
      storage: [''],
      backup: [''],
      security: ['']
    });

    // listen to form changes
    this.form.valueChanges.subscribe(val => {
      this.calculatePrice(val);
    });

    this.calculatePrice(this.form.value);
  }


  calculatePrice(val: any) {

    const serverPrice = 999;
    const storagePrice = 999;
    const backupPrice = 999;
    const securityPrice = 999;

    this.summary.servers = val.servers * serverPrice;
    this.summary.storage = val.storage ? storagePrice : 0;
    this.summary.backup = val.backup ? backupPrice : 0;
    this.summary.security = val.security ? securityPrice : 0;

    this.summary.total =
      this.summary.servers +
      this.summary.storage +
      this.summary.backup +
      this.summary.security;
  }

}
