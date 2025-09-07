
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { AdvertisementType } from '../advertisementType';

import { AdvertisementPlan } from '../advertisementPlan';



export class Promotion extends BaseEntity implements IBaseEntity<Promotion> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Promotion.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'promotion', 'طرح تشویقی');

  //endregion

  //#region Fields

	public advertisementType?: AdvertisementType = new AdvertisementType();
	
	public title: string = '';
	
	public from?: Date = new Date();
	
	public to?: Date = new Date();
	
	public extraDurationFactor: number = 0;
	
	public isActive?: boolean = false;
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfAdvertisementPlan: AdvertisementPlan[] = [];

  //#endregion

  public static Validate(promotion: Promotion) : boolean {
    let result = 
      Validator.Validate(promotion.advertisementType) &&
		Validator.Validate(promotion.title) &&
		Validator.Validate(promotion.from) &&
		Validator.Validate(promotion.to) &&
		Validator.Validate(promotion.descriptor);

    if(result === false)
      console.log('Promotion is unvalid : ', promotion);

    return result;
  }
}
