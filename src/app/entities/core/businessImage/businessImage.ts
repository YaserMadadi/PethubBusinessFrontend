
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';




export class BusinessImage extends BaseEntity implements IBaseEntity<BusinessImage> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessImage.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessImage', 'Business Image');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public imageUrl: string = '';
	
	public size: number = 0;
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessImage: BusinessImage) : boolean {
    let result = 
      Validator.Validate(businessImage.business) &&
		Validator.Validate(businessImage.imageUrl) &&
		Validator.Validate(businessImage.descriptor);

    if(result === false)
      console.log('BusinessImage is unvalid : ', businessImage);

    return result;
  }
}
