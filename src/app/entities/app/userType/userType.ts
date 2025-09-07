
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { MenuSection } from '../menuSection';



export class UserType extends BaseEntity implements IBaseEntity<UserType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, UserType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'userType', 'نوع دسترسی');

  //endregion

  //#region Fields

	public title: string = '';
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfMenuSection: MenuSection[] = [];

  //#endregion

  public static Validate(userType: UserType) : boolean {
    let result = 
      Validator.Validate(userType.title) &&
		Validator.Validate(userType.descriptor);

    if(result === false)
      console.log('UserType is unvalid : ', userType);

    return result;
  }
}
