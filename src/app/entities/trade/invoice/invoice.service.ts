

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Invoice, InvoiceBuilder } from '.';

import { AdvertisementPlanService } from '../../core/advertisementPlan';


@Injectable({ providedIn: 'root' })
export class InvoiceService extends Service<Invoice> implements IService<Invoice> {

  constructor(){
    super(Invoice.Info, inject(InvoiceBuilder));
  }

  public advertisementPlanService: AdvertisementPlanService = inject(AdvertisementPlanService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Invoice> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Invoice[]> {
    return super.RetrieveAll();
  }

  override Save(invoice: Invoice): Observable<Invoice> {
    if (!Invoice.Validate(invoice)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(invoice);
    }
    return super.Save(invoice);
  }

  override SaveAttached(invoice: Invoice): Observable<Invoice> {
    if (!Invoice.Validate(invoice)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(invoice);
    }
    return super.SaveAttached(invoice);
  }

  override SaveCollection(invoiceList: Invoice[]): Observable<Result> {
    return super.SaveCollection(invoiceList);
  }

  override Delete(invoice: Invoice): Observable<boolean> {
    return super.Delete(invoice);
  }

  override Seek(invoice: Invoice = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Invoice[]> {
    return super.Seek(invoice); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(invoice: Invoice): Observable<Invoice> {
    return super.SeekLast(invoice);
  }

  override SeekByValue(value: string = ''): Observable<Invoice[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
