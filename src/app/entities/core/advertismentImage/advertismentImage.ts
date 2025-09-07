
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Advertisement } from '../advertisement';




export class AdvertismentImage extends BaseEntity implements IBaseEntity<AdvertismentImage> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, AdvertismentImage.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'advertismentImage', 'Advertisment Image');

  //endregion

  //#region Fields

	public advertisement?: Advertisement = new Advertisement();
	
	public imageUrl: string = '';
	
	public size: number = 0;
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(advertismentImage: AdvertismentImage) : boolean {
    let result = 
      Validator.Validate(advertismentImage.advertisement) &&
		Validator.Validate(advertismentImage.imageUrl) &&
		Validator.Validate(advertismentImage.descriptor);

    if(result === false)
      console.log('AdvertismentImage is unvalid : ', advertismentImage);

    return result;
  }
}
