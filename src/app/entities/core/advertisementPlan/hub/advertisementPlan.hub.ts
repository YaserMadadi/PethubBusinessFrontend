

import { CommonModule } from '@angular/common';
import { Component, ViewChild, inject } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { FormsModule } from '@angular/forms';
          
import { DropdownMenuItem, IndexButton, IndexHeader, RowButtons, LookupComponent } from '../../../../../core/ui/components';

import { ForeignkeyLinker } from '../../../../../core/ui/helper';
          
import { IHubUI, HubUI } from '../../../../../core/ui/baseUI';
import { AdvertisementPlan, AdvertisementPlanService } from '..';
import { AdvertisementPlanEditUI } from '../edit/advertisementPlan.edit'
import { AdvertisementPlanDeleteUI } from '../delete/advertisementPlan.delete'
import { Advertisement } from '../../advertisement';
import { Plan } from '../../plan';
import { Promotion } from '../../promotion';
import { Status } from '../../status';
import { Invoice } from '../../../trade/invoice';
import { InvoiceEditUI } from '../../../trade/invoice/edit/invoice.edit';



@Component({
  selector: 'core-advertisementPlan-index',
  templateUrl: './advertisementPlan.hub.html',
  styleUrls: ['./advertisementPlan.hub.scss'],
  providers: [AdvertisementPlanService],
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    ButtonModule,
    IndexButton,
    IndexHeader,
    RowButtons,
    AdvertisementPlanEditUI,
    AdvertisementPlanDeleteUI,
    LookupComponent,
		InvoiceEditUI,
  ]
})
export class AdvertisementPlanHubUI extends HubUI<AdvertisementPlan> implements IHubUI<AdvertisementPlan> {

  constructor(public override service: AdvertisementPlanService = inject(AdvertisementPlanService)) {
    super(service);
    this.advertisementLinker = new ForeignkeyLinker<Advertisement>(this.service.advertisementService, true);
		this.planLinker = new ForeignkeyLinker<Plan>(this.service.planService, true);
		this.promotionLinker = new ForeignkeyLinker<Promotion>(this.service.promotionService, true);
		this.statusLinker = new ForeignkeyLinker<Status>(this.service.statusService, true);

    this.quickAddItems = [
			new DropdownMenuItem('افزودن  فاکتور', () => this.onAddInvoice()),];

    this.linkedEntityItems = [
			new DropdownMenuItem('مدیریت  آگهی', () => this.navigateToUrl('/core/advertisement')),
			new DropdownMenuItem('مدیریت  تعرفه درج آگهی', () => this.navigateToUrl('/core/plan')),
			new DropdownMenuItem('مدیریت  طرح تشویقی', () => this.navigateToUrl('/core/promotion')),
			new DropdownMenuItem('مدیریت  وضعیت های پرداخت', () => this.navigateToUrl('/core/status')),
		];
  }

  public advertisementLinker: ForeignkeyLinker<Advertisement>;

	public planLinker: ForeignkeyLinker<Plan>;

	public promotionLinker: ForeignkeyLinker<Promotion>;

	public statusLinker: ForeignkeyLinker<Status>;

  
  @ViewChild('invoiceEditUI')
  public invoiceEditUI!: InvoiceEditUI;

  onAddInvoice() {
    let invoice = new Invoice();
    invoice.advertisementPlan = this.currentInstance;
    this.invoiceEditUI.Show(invoice);
  }


}
