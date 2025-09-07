
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { AdvertisementPlan } from '../../core/advertisementPlan';

import { ApplyDiscountCredit } from '../applyDiscountCredit';
import { Payment } from '../payment';



export class Invoice extends BaseEntity implements IBaseEntity<Invoice> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Invoice.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'invoice', 'فاکتور');

  //endregion

  //#region Fields

	public dateTime?: Date = new Date();
	
	public advertisementPlan?: AdvertisementPlan = new AdvertisementPlan();
	
	public planPrice: number = 0;
	
	public discountPrice: number = 0;
	
	public payableAmount: number = 0;
	
	public isPaid?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfApplyDiscountCredit: ApplyDiscountCredit[] = [];
	
	public listOfPayment: Payment[] = [];

  //#endregion

  public static Validate(invoice: Invoice) : boolean {
    let result = 
      Validator.Validate(invoice.advertisementPlan) &&
		Validator.Validate(invoice.descriptor);

    if(result === false)
      console.log('Invoice is unvalid : ', invoice);

    return result;
  }
}
