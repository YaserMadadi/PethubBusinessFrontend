
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { DiscountCredit } from '../discountCredit';
import { Invoice } from '../invoice';




export class ApplyDiscountCredit extends BaseEntity implements IBaseEntity<ApplyDiscountCredit> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, ApplyDiscountCredit.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'applyDiscountCredit', 'اعمال کد تخفیف');

  //endregion

  //#region Fields

	public discountCredit?: DiscountCredit = new DiscountCredit();
	
	public invoice?: Invoice = new Invoice();
	
	public applyTime?: Date = new Date();
	
	public isApplied?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(applyDiscountCredit: ApplyDiscountCredit) : boolean {
    let result = 
      Validator.Validate(applyDiscountCredit.discountCredit) &&
		Validator.Validate(applyDiscountCredit.invoice) &&
		Validator.Validate(applyDiscountCredit.descriptor);

    if(result === false)
      console.log('ApplyDiscountCredit is unvalid : ', applyDiscountCredit);

    return result;
  }
}
