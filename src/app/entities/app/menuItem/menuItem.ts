
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Menu } from '../menu';




export class MenuItem extends BaseEntity implements IBaseEntity<MenuItem> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, MenuItem.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'menuItem', 'منو آیتم');

  //endregion

  //#region Fields

	public name: string = '';
	
	public menu?: Menu = new Menu();
	
	public url: string = '';
	
	public icon: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(menuItem: MenuItem) : boolean {
    let result = 
      Validator.Validate(menuItem.name) &&
		Validator.Validate(menuItem.menu) &&
		Validator.Validate(menuItem.url) &&
		Validator.Validate(menuItem.icon) &&
		Validator.Validate(menuItem.descriptor);

    if(result === false)
      console.log('MenuItem is unvalid : ', menuItem);

    return result;
  }
}
