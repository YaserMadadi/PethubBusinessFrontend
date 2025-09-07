

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { Payment } from '.';


@Injectable({ providedIn: 'root' })
export class PaymentBuilder extends ServiceBuilder<Payment> implements IServiceBuilder<Payment> {

  constructor() {
        super();
    }

  
  BuildInstance(): Payment;
  BuildInstance(id: number): Payment;
  BuildInstance(id: number, descriptor: string): Payment;
  BuildInstance(id: number = 0, descriptor: string = ''): Payment {
    return new Payment(id, descriptor);
  }

  BuildSeekInstance(): Payment {
    return PaymentBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): Payment {
    let payment = new Payment();
    payment.invoice = undefined;
		payment.paymentType = undefined;
		payment.transactionTime = undefined;
		payment.paymentStatus = undefined;
		payment.isPaid = undefined;
    return payment;
  }
}