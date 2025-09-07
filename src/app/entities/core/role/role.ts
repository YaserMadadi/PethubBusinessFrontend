
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { RolePermission } from '../rolePermission';
import { StaffRole } from '../staffRole';



export class Role extends BaseEntity implements IBaseEntity<Role> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Role.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'role', 'گروه کاربری');

  //endregion

  //#region Fields

	public title: string = '';
	
	public description: string = '';
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfRolePermission: RolePermission[] = [];
	
	public listOfStaffRole: StaffRole[] = [];

  //#endregion

  public static Validate(role: Role) : boolean {
    let result = 
      Validator.Validate(role.title) &&
		Validator.Validate(role.descriptor);

    if(result === false)
      console.log('Role is unvalid : ', role);

    return result;
  }
}
