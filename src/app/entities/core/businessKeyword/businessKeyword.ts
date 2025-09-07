
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';




export class BusinessKeyword extends BaseEntity implements IBaseEntity<BusinessKeyword> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessKeyword.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessKeyword', 'کلمات کلیدی بیزینس');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public keyword: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessKeyword: BusinessKeyword) : boolean {
    let result = 
      Validator.Validate(businessKeyword.business) &&
		Validator.Validate(businessKeyword.keyword) &&
		Validator.Validate(businessKeyword.descriptor);

    if(result === false)
      console.log('BusinessKeyword is unvalid : ', businessKeyword);

    return result;
  }
}
