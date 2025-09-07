
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { StaffRole } from '../staffRole';

import { StaffRoleSuspensionResolve } from '../staffRoleSuspensionResolve';



export class StaffRoleSuspension extends BaseEntity implements IBaseEntity<StaffRoleSuspension> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, StaffRoleSuspension.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'staffRoleSuspension', 'تعلیق عضویت در گروه');

  //endregion

  //#region Fields

	public staffRole?: StaffRole = new StaffRole();
	
	public time?: Date = new Date();
	
	public description: string = '';
	
	public isSolved?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfStaffRoleSuspensionResolve: StaffRoleSuspensionResolve[] = [];

  //#endregion

  public static Validate(staffRoleSuspension: StaffRoleSuspension) : boolean {
    let result = 
      Validator.Validate(staffRoleSuspension.staffRole) &&
		Validator.Validate(staffRoleSuspension.descriptor);

    if(result === false)
      console.log('StaffRoleSuspension is unvalid : ', staffRoleSuspension);

    return result;
  }
}
