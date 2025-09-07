
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { DiscountType } from '../discountType';

import { DiscountCredit } from '../discountCredit';



export class Discount extends BaseEntity implements IBaseEntity<Discount> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Discount.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'discount', 'تخفیفات');

  //endregion

  //#region Fields

	public title: string = '';
	
	public description: string = '';
	
	public discountType?: DiscountType = new DiscountType();
	
	public value: number = 0;

	//#endregion
    
  //#region Collection Properties

  public listOfDiscountCredit: DiscountCredit[] = [];

  //#endregion

  public static Validate(discount: Discount) : boolean {
    let result = 
      Validator.Validate(discount.title) &&
		Validator.Validate(discount.discountType) &&
		Validator.Validate(discount.descriptor);

    if(result === false)
      console.log('Discount is unvalid : ', discount);

    return result;
  }
}
