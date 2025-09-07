
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { MenuSection } from '../menuSection';

import { MenuItem } from '../menuItem';



export class Menu extends BaseEntity implements IBaseEntity<Menu> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Menu.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'menu', 'منو');

  //endregion

  //#region Fields

	public name: string = '';
	
	public menuSection?: MenuSection = new MenuSection();
	
	public icon: string = '';
	
	public url: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfMenuItem: MenuItem[] = [];

  //#endregion

  public static Validate(menu: Menu) : boolean {
    let result = 
      Validator.Validate(menu.name) &&
		Validator.Validate(menu.menuSection) &&
		Validator.Validate(menu.icon) &&
		Validator.Validate(menu.url) &&
		Validator.Validate(menu.descriptor);

    if(result === false)
      console.log('Menu is unvalid : ', menu);

    return result;
  }
}
