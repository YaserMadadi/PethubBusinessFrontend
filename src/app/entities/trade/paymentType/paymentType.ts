
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { Payment } from '../payment';



export class PaymentType extends BaseEntity implements IBaseEntity<PaymentType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, PaymentType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'paymentType', 'نوع پرداخت');

  //endregion

  //#region Fields

	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfPayment: Payment[] = [];

  //#endregion

  public static Validate(paymentType: PaymentType) : boolean {
    let result = 
      Validator.Validate(paymentType.title) &&
		Validator.Validate(paymentType.descriptor);

    if(result === false)
      console.log('PaymentType is unvalid : ', paymentType);

    return result;
  }
}
