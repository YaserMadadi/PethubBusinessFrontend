

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Invoice } from '.';


@Injectable({ providedIn: 'root' })
export class InvoiceBuilder extends ServiceBuilder<Invoice> implements IServiceBuilder<Invoice> {

  constructor() {
        super();
    }

  
  BuildInstance(): Invoice;
  BuildInstance(id: number): Invoice;
  BuildInstance(id: number, descriptor: string): Invoice;
  BuildInstance(id: number = 0, descriptor: string = ''): Invoice {
    return new Invoice(id, descriptor);
  }

  BuildSeekInstance(): Invoice {
    return InvoiceBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Invoice {
    let invoice = new Invoice();
    invoice.dateTime = undefined;
		invoice.advertisementPlan = undefined;
		invoice.isPaid = undefined;
    return invoice;
  }
}