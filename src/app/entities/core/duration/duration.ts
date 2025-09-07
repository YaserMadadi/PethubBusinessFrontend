
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { Plan } from '../plan';



export class Duration extends BaseEntity implements IBaseEntity<Duration> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Duration.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'duration', 'مدت زمان');

  //endregion

  //#region Fields

	public title: string = '';
	
	public dayCount: number = 0;
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfPlan: Plan[] = [];

  //#endregion

  public static Validate(duration: Duration) : boolean {
    let result = 
      Validator.Validate(duration.title) &&
		Validator.Validate(duration.descriptor);

    if(result === false)
      console.log('Duration is unvalid : ', duration);

    return result;
  }
}
