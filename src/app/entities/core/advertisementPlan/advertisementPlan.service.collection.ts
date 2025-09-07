
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ServiceCollection, IServiceCollection, API_Operation } from '../../../../core/service';

import { AdvertisementPlan } from '.';
import { Invoice, InvoiceBuilder } from '../../trade/invoice';


@Injectable({ providedIn: 'root' })
export class AdvertisementPlanServiceCollection extends ServiceCollection<AdvertisementPlan> implements IServiceCollection<AdvertisementPlan> {

  constructor() {
    super(inject(API_Operation<AdvertisementPlan>));
  }

  //#region CollectionMethods

  CollectionOfInvoice(advertisementPlan_id: number, invoice: Invoice = InvoiceBuilder.BuildSeekInstance()): Observable<Invoice[]> {
    return super.CollectionOf<Invoice>(new AdvertisementPlan(advertisementPlan_id), invoice);
  }

	//#endregion
}
