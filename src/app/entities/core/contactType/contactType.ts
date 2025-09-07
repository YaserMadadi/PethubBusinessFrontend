
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { BusinessContact } from '../businessContact';



export class ContactType extends BaseEntity implements IBaseEntity<ContactType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, ContactType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'contactType', 'نوع کانال ارتباطی');

  //endregion

  //#region Fields

	public title: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfBusinessContact: BusinessContact[] = [];

  //#endregion

  public static Validate(contactType: ContactType) : boolean {
    let result = 
      Validator.Validate(contactType.title) &&
		Validator.Validate(contactType.descriptor);

    if(result === false)
      console.log('ContactType is unvalid : ', contactType);

    return result;
  }
}
