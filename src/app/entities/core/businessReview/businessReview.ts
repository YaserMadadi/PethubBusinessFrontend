
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';
import { UserProfile } from '../userProfile';




export class BusinessReview extends BaseEntity implements IBaseEntity<BusinessReview> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessReview.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessReview', 'بازخورد بیزینس');

  //endregion

  //#region Fields

	public userProfile?: UserProfile = new UserProfile();
	
	public business?: Business = new Business();
	
	public dateTime?: Date = new Date();
	
	public rate: number = 0;
	
	public comment: string = '';

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessReview: BusinessReview) : boolean {
    let result = 
      Validator.Validate(businessReview.userProfile) &&
		Validator.Validate(businessReview.business) &&
		Validator.Validate(businessReview.descriptor);

    if(result === false)
      console.log('BusinessReview is unvalid : ', businessReview);

    return result;
  }
}
