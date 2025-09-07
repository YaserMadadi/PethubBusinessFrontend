
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { BusinessActiveTime } from '../businessActiveTime';



export class WeekDay extends BaseEntity implements IBaseEntity<WeekDay> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, WeekDay.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'weekDay', 'Week Day');

  //endregion

  //#region Fields

	public title: string = '';
	
	public englishTitle: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfBusinessActiveTime: BusinessActiveTime[] = [];

  //#endregion

  public static Validate(weekDay: WeekDay) : boolean {
    let result = 
      Validator.Validate(weekDay.title) &&
		Validator.Validate(weekDay.englishTitle) &&
		Validator.Validate(weekDay.descriptor);

    if(result === false)
      console.log('WeekDay is unvalid : ', weekDay);

    return result;
  }
}
