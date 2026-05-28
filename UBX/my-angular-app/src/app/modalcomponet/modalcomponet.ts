import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, EventEmitter, Output, ViewChild ,ChangeDetectorRef  } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { forkJoin } from 'rxjs/internal/observable/forkJoin';
import { ErrorModal } from '../error-modal/error-modal';
import { SuccessModal } from '../success-modal/success-modal';
import {  NgbModal } from '@ng-bootstrap/ng-bootstrap';
declare var bootstrap: any;
@Component({
  selector: 'app-modalcomponet',
  imports: [CommonModule,ReactiveFormsModule,ErrorModal,SuccessModal],
  templateUrl: './modalcomponet.html',
  styleUrl: './modalcomponet.css',
    standalone: true,
})
export class Modalcomponet {
   demoForm!: FormGroup;
  isSubmitting = false;
 modalInstance!: any;
successMessage = '';
showSuccess = false;
showError = false;
  constructor(private fb: FormBuilder, private http: HttpClient, private modalService: NgbModal,private cdr: ChangeDetectorRef) {}
   @ViewChild('autoModal') modalRef!: ElementRef;
  @Output() closed = new EventEmitter<void>();

  modal: any;

  ngAfterViewInit() {
    // wait until DOM fully rendered
    setTimeout(() => {
      this.modal = new bootstrap.Modal(this.modalRef.nativeElement);
      this.modal.show();
      this.cdr.detectChanges();
      // detect when modal is closed
      this.modalRef.nativeElement.addEventListener('hidden.bs.modal', () => {
        this.closed.emit();
      });

    });
     this.cdr.detectChanges();
     this.modalInstance = new bootstrap.Modal(this.modalRef.nativeElement);
  }

    ngOnInit() {
    this.demoForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      phone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      email: ['', [Validators.required, Validators.email]],
      nature_of_enquiry: ['', Validators.required],
      looking_for: ['', Validators.required],
    });
  }
  closeModal() {
    this.modal.hide();
  }

  ngOnDestroy() {
    if (this.modal) {
      this.modal.dispose();
    }
  }

   submitForm() {
 setTimeout(() => {
    this.isSubmitting = true;
  });
      if (this.demoForm.invalid) {
    this.demoForm.markAllAsTouched();
    return;
  }

  this.isSubmitting = true;
  this.successMessage = '';

  const payload = this.demoForm.value;

  const marketingApi = this.http.post(
    'https://ubxcloud-fzb4e2evbudmfchn.australiaeast-01.azurewebsites.net/request/marketing/email',
    payload
  );

  const customerApi = this.http.post(
    'https://ubxcloud-fzb4e2evbudmfchn.australiaeast-01.azurewebsites.net/request/customer/email',
    payload
  );

  forkJoin([marketingApi, customerApi]).subscribe({

      next: () => {
       
        this.closeModal();

        // open success modal (WILL NOT AUTO CLOSE)
        this.modalService.open(SuccessModal, {
          backdrop: 'static',
          keyboard: false,
          centered: true
        });
       //  this.isSubmitting = false;
      },

      error: () => {
        
        this.closeModal();

        // open error modal (WILL NOT AUTO CLOSE)
        this.modalService.open(ErrorModal, {
          backdrop: 'static',
          keyboard: false,
          centered: true
        });
      //  this.isSubmitting = false;
      }

    });

   }
}
