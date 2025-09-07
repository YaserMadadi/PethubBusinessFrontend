
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Role } from '../role';
import { Staff } from '../staff';

import { StaffRoleSuspension } from '../staffRoleSuspension';



export class StaffRole extends BaseEntity implements IBaseEntity<StaffRole> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, StaffRole.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'staffRole', 'گروه های کاربری پرسنل');

  //endregion

  //#region Fields

	public staff?: Staff = new Staff();
	
	public role?: Role = new Role();
	
	public isSuspend?: boolean = false;
	
	public assignDate?: Date = new Date();

	//#endregion
    
  //#region Collection Properties

  public listOfStaffRoleSuspension: StaffRoleSuspension[] = [];

  //#endregion

  public static Validate(staffRole: StaffRole) : boolean {
    let result = 
      Validator.Validate(staffRole.staff) &&
		Validator.Validate(staffRole.role) &&
		Validator.Validate(staffRole.descriptor);

    if(result === false)
      console.log('StaffRole is unvalid : ', staffRole);

    return result;
  }
}
