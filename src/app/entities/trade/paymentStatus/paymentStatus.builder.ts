

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { PaymentStatus } from '.';


@Injectable({ providedIn: 'root' })
export class PaymentStatusBuilder extends ServiceBuilder<PaymentStatus> implements IServiceBuilder<PaymentStatus> {

  constructor() {
        super();
    }

  
  BuildInstance(): PaymentStatus;
  BuildInstance(id: number): PaymentStatus;
  BuildInstance(id: number, descriptor: string): PaymentStatus;
  BuildInstance(id: number = 0, descriptor: string = ''): PaymentStatus {
    return new PaymentStatus(id, descriptor);
  }

  BuildSeekInstance(): PaymentStatus {
    return PaymentStatusBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): PaymentStatus {
    let paymentStatus = new PaymentStatus();
    paymentStatus.isActive = undefined;
    return paymentStatus;
  }
}