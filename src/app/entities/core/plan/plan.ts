
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { AdvertisementType } from '../advertisementType';
import { Duration } from '../duration';
import { Placement } from '../placement';

import { AdvertisementPlan } from '../advertisementPlan';



export class Plan extends BaseEntity implements IBaseEntity<Plan> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Plan.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'plan', 'تعرفه درج آگهی');

  //endregion

  //#region Fields

	public title: string = '';
	
	public advertisementType?: AdvertisementType = new AdvertisementType();
	
	public placement?: Placement = new Placement();
	
	public duration?: Duration = new Duration();
	
	public price: number = 0;
	
	public pricePerDay: number = 0;
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfAdvertisementPlan: AdvertisementPlan[] = [];

  //#endregion

  public static Validate(plan: Plan) : boolean {
    let result = 
      Validator.Validate(plan.title) &&
		Validator.Validate(plan.advertisementType) &&
		Validator.Validate(plan.placement) &&
		Validator.Validate(plan.duration);

    if(result === false)
      console.log('Plan is unvalid : ', plan);

    return result;
  }
}
