
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';




export class BusinessView extends BaseEntity implements IBaseEntity<BusinessView> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessView.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessView', 'آمار بازدید');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public date?: Date = new Date();
	
	public time?: string = '';

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessView: BusinessView) : boolean {
    let result = 
      Validator.Validate(businessView.business) &&
		Validator.Validate(businessView.date) &&
		Validator.Validate(businessView.descriptor);

    if(result === false)
      console.log('BusinessView is unvalid : ', businessView);

    return result;
  }
}
