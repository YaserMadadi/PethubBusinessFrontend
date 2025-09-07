
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';




export class DailyViewReport extends BaseEntity implements IBaseEntity<DailyViewReport> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, DailyViewReport.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'dailyViewReport', 'بازدید روزانه');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public date?: Date = new Date();
	
	public viewCount: number = 0;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(dailyViewReport: DailyViewReport) : boolean {
    let result = 
      Validator.Validate(dailyViewReport.business) &&
		Validator.Validate(dailyViewReport.date) &&
		Validator.Validate(dailyViewReport.descriptor);

    if(result === false)
      console.log('DailyViewReport is unvalid : ', dailyViewReport);

    return result;
  }
}
