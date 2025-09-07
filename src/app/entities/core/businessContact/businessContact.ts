
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Business } from '../business';
import { ContactType } from '../contactType';




export class BusinessContact extends BaseEntity implements IBaseEntity<BusinessContact> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessContact.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessContact', 'کانال ارتباطی بیزینس');

  //endregion

  //#region Fields

	public business?: Business = new Business();
	
	public contactType?: ContactType = new ContactType();
	
	public value: string = '';
	
	public isVisible?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessContact: BusinessContact) : boolean {
    let result = 
      Validator.Validate(businessContact.business) &&
		Validator.Validate(businessContact.contactType) &&
		Validator.Validate(businessContact.value) &&
		Validator.Validate(businessContact.descriptor);

    if(result === false)
      console.log('BusinessContact is unvalid : ', businessContact);

    return result;
  }
}
