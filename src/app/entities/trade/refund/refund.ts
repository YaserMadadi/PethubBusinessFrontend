
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Payment } from '../payment';
import { PaymentStatus } from '../paymentStatus';




export class Refund extends BaseEntity implements IBaseEntity<Refund> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Refund.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'refund', 'بازپرداخت');

  //endregion

  //#region Fields

	public payment?: Payment = new Payment();
	
	public transactionTime?: Date = new Date();
	
	public amount: number = 0;
	
	public paymentStatus?: PaymentStatus = new PaymentStatus();
	
	public referenceNumber: string = '';
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(refund: Refund) : boolean {
    let result = 
      Validator.Validate(refund.payment) &&
		Validator.Validate(refund.paymentStatus) &&
		Validator.Validate(refund.referenceNumber) &&
		Validator.Validate(refund.descriptor);

    if(result === false)
      console.log('Refund is unvalid : ', refund);

    return result;
  }
}
