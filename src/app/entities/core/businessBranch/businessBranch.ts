
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';
import { City } from '../city';




export class BusinessBranch extends BaseEntity implements IBaseEntity<BusinessBranch> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessBranch.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessBranch', 'شعب بیزینس');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public city?: City = new City();
	
	public address: string = '';
	
	public postalCode: string = '';
	
	public googleMap: string = '';
	
	public phoneNumber: string = '';

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessBranch: BusinessBranch) : boolean {
    let result = 
      Validator.Validate(businessBranch.business) &&
		Validator.Validate(businessBranch.city) &&
		Validator.Validate(businessBranch.address) &&
		Validator.Validate(businessBranch.postalCode) &&
		Validator.Validate(businessBranch.googleMap) &&
		Validator.Validate(businessBranch.phoneNumber) &&
		Validator.Validate(businessBranch.descriptor);

    if(result === false)
      console.log('BusinessBranch is unvalid : ', businessBranch);

    return result;
  }
}
