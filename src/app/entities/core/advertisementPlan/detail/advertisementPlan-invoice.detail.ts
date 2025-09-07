
import { Component, inject, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DetailUI } from '../../../../../core/ui/baseUI';
import { SHARED_PIPES } from '../../../../../core/ui/pipes/sharedPipes';
import { LookupComponent, RowButtons, DetailButton } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';


import { AdvertisementPlan, AdvertisementPlanServiceCollection } from '../../../core/advertisementPlan';
import { Invoice, InvoiceBuilder } from '../../../trade/invoice';
import { InvoiceEditUI } from '../../../trade/invoice/edit/invoice.edit'
import { InvoiceDeleteUI } from '../../../trade/invoice/delete/invoice.delete'



@Component({
  selector: 'core-advertisementPlan-invoice-detail',
  templateUrl: './advertisementPlan-invoice.detail.html',
  styleUrls: ['./advertisementPlan-invoice.detail.scss'],
  imports: [
    FormsModule,
    CommonModule,
    SHARED_PIPES,
    DetailButton,
    RowButtons,
    
    InvoiceEditUI,        
    InvoiceDeleteUI,
  ]
}) 
export class AdvertisementPlan_Invoice_DetailUI extends DetailUI<AdvertisementPlan, Invoice> {

  constructor(private serviceCollection: AdvertisementPlanServiceCollection = inject(AdvertisementPlanServiceCollection)) {
    super(serviceCollection.CollectionOfInvoice.bind(serviceCollection), inject(InvoiceBuilder));
    this.currentInstance = new Invoice();
  }

  @Input()
  public set advertisementPlan(value: AdvertisementPlan) {
    this.masterInstance = { ...value };
    //this.currentInstance.advertisementPlan = { ...value };
    this.sourceInstance.advertisementPlan = { ...value };
  }

  

}
