
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { AdvertisementPlan } from '../advertisementPlan';



export class Status extends BaseEntity implements IBaseEntity<Status> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Status.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'status', 'وضعیت های پرداخت');

  //endregion

  //#region Fields

	public title: string = '';
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfAdvertisementPlan: AdvertisementPlan[] = [];

  //#endregion

  public static Validate(status: Status) : boolean {
    let result = 
      Validator.Validate(status.title) &&
		Validator.Validate(status.descriptor);

    if(result === false)
      console.log('Status is unvalid : ', status);

    return result;
  }
}
