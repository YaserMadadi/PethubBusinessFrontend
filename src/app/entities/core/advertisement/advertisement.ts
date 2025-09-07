
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';

import { AdvertisementPlan } from '../advertisementPlan';
import { AdvertismentImage } from '../advertismentImage';



export class Advertisement extends BaseEntity implements IBaseEntity<Advertisement> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Advertisement.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'advertisement', 'آگهی');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public title: string = '';
	
	public tagLine: string = '';
	
	public description: string = '';
	
	public isFinal?: boolean = false;
	
	public isPaid?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfAdvertisementPlan: AdvertisementPlan[] = [];
	
	public listOfAdvertismentImage: AdvertismentImage[] = [];

  //#endregion

  public static Validate(advertisement: Advertisement) : boolean {
    let result = 
      Validator.Validate(advertisement.business) &&
		Validator.Validate(advertisement.title) &&
		Validator.Validate(advertisement.tagLine) &&
		Validator.Validate(advertisement.descriptor);

    if(result === false)
      console.log('Advertisement is unvalid : ', advertisement);

    return result;
  }
}
