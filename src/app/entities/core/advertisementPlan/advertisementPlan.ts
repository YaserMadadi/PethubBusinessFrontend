
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Advertisement } from '../advertisement';
import { Plan } from '../plan';
import { Promotion } from '../promotion';
import { Status } from '../status';

import { Invoice } from '../../trade/invoice';



export class AdvertisementPlan extends BaseEntity implements IBaseEntity<AdvertisementPlan> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, AdvertisementPlan.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'advertisementPlan', 'پلن آگهی');

  //endregion

  //#region Fields

	public advertisement?: Advertisement = new Advertisement();
	
	public plan?: Plan = new Plan();
	
	public startTime?: Date = new Date();
	
	public expireTime?: Date = new Date();
	
	public promotion?: Promotion = new Promotion();
	
	public promotedExpireTime?: Date = new Date();
	
	public status?: Status = new Status();

	//#endregion
    
  //#region Collection Properties

  public listOfInvoice: Invoice[] = [];

  //#endregion

  public static Validate(advertisementPlan: AdvertisementPlan) : boolean {
    let result = 
      Validator.Validate(advertisementPlan.advertisement) &&
		Validator.Validate(advertisementPlan.plan) &&
		Validator.Validate(advertisementPlan.promotion) &&
		Validator.Validate(advertisementPlan.status) &&
		Validator.Validate(advertisementPlan.descriptor);

    if(result === false)
      console.log('AdvertisementPlan is unvalid : ', advertisementPlan);

    return result;
  }
}
