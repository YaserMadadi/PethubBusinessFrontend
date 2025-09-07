

import { Injectable } from '@angular/core';
import { ServiceBuilder, IServiceBuilder } from '../../../../core/service';

import { ApplyDiscountCredit } from '.';


@Injectable({ providedIn: 'root' })
export class ApplyDiscountCreditBuilder extends ServiceBuilder<ApplyDiscountCredit> implements IServiceBuilder<ApplyDiscountCredit> {

  constructor() {
        super();
    }

  
  BuildInstance(): ApplyDiscountCredit;
  BuildInstance(id: number): ApplyDiscountCredit;
  BuildInstance(id: number, descriptor: string): ApplyDiscountCredit;
  BuildInstance(id: number = 0, descriptor: string = ''): ApplyDiscountCredit {
    return new ApplyDiscountCredit(id, descriptor);
  }

  BuildSeekInstance(): ApplyDiscountCredit {
    return ApplyDiscountCreditBuilder.BuildSeekInstance();
  }

  static BuildSeekInstance(): ApplyDiscountCredit {
    let applyDiscountCredit = new ApplyDiscountCredit();
    applyDiscountCredit.discountCredit = undefined;
		applyDiscountCredit.invoice = undefined;
		applyDiscountCredit.applyTime = undefined;
		applyDiscountCredit.isApplied = undefined;
    return applyDiscountCredit;
  }
}