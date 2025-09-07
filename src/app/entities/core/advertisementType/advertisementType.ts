
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { Plan } from '../plan';
import { Promotion } from '../promotion';



export class AdvertisementType extends BaseEntity implements IBaseEntity<AdvertisementType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, AdvertisementType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'advertisementType', 'نوع آگهی');

  //endregion

  //#region Fields

	public title: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfPlan: Plan[] = [];
	
	public listOfPromotion: Promotion[] = [];

  //#endregion

  public static Validate(advertisementType: AdvertisementType) : boolean {
    let result = 
      Validator.Validate(advertisementType.title) &&
		Validator.Validate(advertisementType.descriptor);

    if(result === false)
      console.log('AdvertisementType is unvalid : ', advertisementType);

    return result;
  }
}
