
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { UserType } from '../userType';

import { Menu } from '../menu';



export class MenuSection extends BaseEntity implements IBaseEntity<MenuSection> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, MenuSection.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'menuSection', 'گروه منو');

  //endregion

  //#region Fields

	public name: string = '';
	
	public userType?: UserType = new UserType();

	//#endregion
    
  //#region Collection Properties

  public listOfMenu: Menu[] = [];

  //#endregion

  public static Validate(menuSection: MenuSection) : boolean {
    let result = 
      Validator.Validate(menuSection.name) &&
		Validator.Validate(menuSection.userType) &&
		Validator.Validate(menuSection.descriptor);

    if(result === false)
      console.log('MenuSection is unvalid : ', menuSection);

    return result;
  }
}
