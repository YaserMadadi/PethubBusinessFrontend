
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';
import { WeekDay } from '../weekDay';




export class BusinessActiveTime extends BaseEntity implements IBaseEntity<BusinessActiveTime> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessActiveTime.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessActiveTime', 'Business Active Time');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public weekDay?: WeekDay = new WeekDay();
	
	public from?: string = '';
	
	public to?: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessActiveTime: BusinessActiveTime) : boolean {
    let result = 
      Validator.Validate(businessActiveTime.business) &&
		Validator.Validate(businessActiveTime.weekDay) &&
		Validator.Validate(businessActiveTime.descriptor);

    if(result === false)
      console.log('BusinessActiveTime is unvalid : ', businessActiveTime);

    return result;
  }
}
