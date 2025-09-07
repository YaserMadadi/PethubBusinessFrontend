

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { Invoice, InvoiceService } from '..';
import { AdvertisementPlan } from '../../../core/advertisementPlan';



@Component({
  selector: 'trade-invoice-edit',
  templateUrl: './invoice.edit.html',
  styleUrls: ['./invoice.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class InvoiceEditUI extends EditUI<Invoice> {
    
  constructor(public override service: InvoiceService = inject(InvoiceService )) {
    super(service); 
    this.advertisementPlanLinker = new ForeignkeyLinker<AdvertisementPlan>(this.service.advertisementPlanService, true);
  }

  @Input() 
  set advertisementPlanLocked(value: boolean) {
    this.advertisementPlanLinker.locked = value;
  }

  public advertisementPlanLinker: ForeignkeyLinker<AdvertisementPlan>;

}
