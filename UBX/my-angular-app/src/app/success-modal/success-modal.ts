import { CommonModule } from '@angular/common';
import { Component, ViewChild ,ElementRef, Input, Output, EventEmitter, SimpleChanges, OnChanges, AfterViewInit} from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
@Component({
  selector: 'app-success-modal',
  imports: [CommonModule],
  templateUrl: './success-modal.html',
  styleUrl: './success-modal.css',
   standalone: true,
})
export class SuccessModal  {
  constructor(public activeModal: NgbActiveModal) {}

  close() {
    this.activeModal.close();
  }
}
