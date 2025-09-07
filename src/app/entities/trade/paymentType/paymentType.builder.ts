

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { PaymentType } from '.';


@Injectable({ providedIn: 'root' })
export class PaymentTypeBuilder extends ServiceBuilder<PaymentType> implements IServiceBuilder<PaymentType> {

  constructor() {
        super();
    }

  
  BuildInstance(): PaymentType;
  BuildInstance(id: number): PaymentType;
  BuildInstance(id: number, descriptor: string): PaymentType;
  BuildInstance(id: number = 0, descriptor: string = ''): PaymentType {
    return new PaymentType(id, descriptor);
  }

  BuildSeekInstance(): PaymentType {
    return PaymentTypeBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): PaymentType {
    let paymentType = new PaymentType();
    paymentType.isActive = undefined;
    return paymentType;
  }
}