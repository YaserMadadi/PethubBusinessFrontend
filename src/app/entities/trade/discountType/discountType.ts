
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { Discount } from '../discount';



export class DiscountType extends BaseEntity implements IBaseEntity<DiscountType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, DiscountType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'discountType', 'نوع تخفیف');

  //endregion

  //#region Fields

	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfDiscount: Discount[] = [];

  //#endregion

  public static Validate(discountType: DiscountType) : boolean {
    let result = 
      Validator.Validate(discountType.title) &&
		Validator.Validate(discountType.descriptor);

    if(result === false)
      console.log('DiscountType is unvalid : ', discountType);

    return result;
  }
}
