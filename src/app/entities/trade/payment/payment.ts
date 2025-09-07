
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Invoice } from '../invoice';
import { PaymentStatus } from '../paymentStatus';
import { PaymentType } from '../paymentType';

import { Refund } from '../refund';



export class Payment extends BaseEntity implements IBaseEntity<Payment> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Payment.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'payment', 'پرداخت');

  //endregion

  //#region Fields

	public invoice?: Invoice = new Invoice();
	
	public paymentType?: PaymentType = new PaymentType();
	
	public transactionTime?: Date = new Date();
	
	public amount: number = 0;
	
	public paymentStatus?: PaymentStatus = new PaymentStatus();
	
	public isPaid?: boolean = false;
	
	public referenceNumber: string = '';
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfRefund: Refund[] = [];

  //#endregion

  public static Validate(payment: Payment) : boolean {
    let result = 
      Validator.Validate(payment.invoice) &&
		Validator.Validate(payment.paymentType) &&
		Validator.Validate(payment.paymentStatus) &&
		Validator.Validate(payment.referenceNumber) &&
		Validator.Validate(payment.descriptor);

    if(result === false)
      console.log('Payment is unvalid : ', payment);

    return result;
  }
}
