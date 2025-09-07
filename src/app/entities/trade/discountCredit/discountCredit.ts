
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { BusinessOwnerProfile } from '../../core/businessOwnerProfile';
import { Discount } from '../discount';

import { ApplyDiscountCredit } from '../applyDiscountCredit';



export class DiscountCredit extends BaseEntity implements IBaseEntity<DiscountCredit> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, DiscountCredit.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('trade', 'discountCredit', 'تخفیفات اختصاص یافته');

  //endregion

  //#region Fields

	public businessOwnerProfile?: BusinessOwnerProfile = new BusinessOwnerProfile();
	
	public discount?: Discount = new Discount();
	
	public value: number = 0;
	
	public description: string = '';
	
	public isCheckedOut?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfApplyDiscountCredit: ApplyDiscountCredit[] = [];

  //#endregion

  public static Validate(discountCredit: DiscountCredit) : boolean {
    let result = 
      Validator.Validate(discountCredit.businessOwnerProfile) &&
		Validator.Validate(discountCredit.discount) &&
		Validator.Validate(discountCredit.descriptor);

    if(result === false)
      console.log('DiscountCredit is unvalid : ', discountCredit);

    return result;
  }
}
