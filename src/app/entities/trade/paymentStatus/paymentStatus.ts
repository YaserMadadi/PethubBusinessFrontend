
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { Payment } from '../payment';
import { Refund } from '../refund';



export class PaymentStatus extends BaseEntity implements IBaseEntity<PaymentStatus> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, PaymentStatus.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'paymentStatus', 'وضعیت پرداخت');

  //endregion

  //#region Fields

	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfPayment: Payment[] = [];
	
	public listOfRefund: Refund[] = [];

  //#endregion

  public static Validate(paymentStatus: PaymentStatus) : boolean {
    let result = 
      Validator.Validate(paymentStatus.title) &&
		Validator.Validate(paymentStatus.descriptor);

    if(result === false)
      console.log('PaymentStatus is unvalid : ', paymentStatus);

    return result;
  }
}
