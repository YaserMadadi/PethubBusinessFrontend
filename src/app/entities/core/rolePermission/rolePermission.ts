
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Entity } from '../../infra/entity';
import { Role } from '../role';




export class RolePermission extends BaseEntity implements IBaseEntity<RolePermission> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, RolePermission.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'rolePermission', 'مجوز گروه کاربری');

  //endregion

  //#region Fields

	public role?: Role = new Role();
	
	public entity?: Entity = new Entity();
	
	public addPermission?: boolean = false;
	
	public editPermission?: boolean = false;
	
	public deletePermission?: boolean = false;
	
	public viewPermission?: boolean = false;
	
	public isActive?: boolean = false;
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(rolePermission: RolePermission) : boolean {
    let result = 
      Validator.Validate(rolePermission.role) &&
		Validator.Validate(rolePermission.entity) &&
		Validator.Validate(rolePermission.descriptor);

    if(result === false)
      console.log('RolePermission is unvalid : ', rolePermission);

    return result;
  }
}
