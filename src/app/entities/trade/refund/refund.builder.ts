

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Refund } from '.';


@Injectable({ providedIn: 'root' })
export class RefundBuilder extends ServiceBuilder<Refund> implements IServiceBuilder<Refund> {

  constructor() {
        super();
    }

  
  BuildInstance(): Refund;
  BuildInstance(id: number): Refund;
  BuildInstance(id: number, descriptor: string): Refund;
  BuildInstance(id: number = 0, descriptor: string = ''): Refund {
    return new Refund(id, descriptor);
  }

  BuildSeekInstance(): Refund {
    return RefundBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Refund {
    let refund = new Refund();
    refund.payment = undefined;
		refund.transactionTime = undefined;
		refund.paymentStatus = undefined;
    return refund;
  }
}