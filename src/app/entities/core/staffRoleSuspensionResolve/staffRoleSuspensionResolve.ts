
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { StaffRoleSuspension } from '../staffRoleSuspension';




export class StaffRoleSuspensionResolve extends BaseEntity implements IBaseEntity<StaffRoleSuspensionResolve> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, StaffRoleSuspensionResolve.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'staffRoleSuspensionResolve', 'رفع تعلیق عضویت');

  //endregion

  //#region Fields

	public staffRoleSuspension?: StaffRoleSuspension = new StaffRoleSuspension();
	
	public time?: Date = new Date();
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(staffRoleSuspensionResolve: StaffRoleSuspensionResolve) : boolean {
    let result = 
      Validator.Validate(staffRoleSuspensionResolve.staffRoleSuspension) &&
		Validator.Validate(staffRoleSuspensionResolve.descriptor);

    if(result === false)
      console.log('StaffRoleSuspensionResolve is unvalid : ', staffRoleSuspensionResolve);

    return result;
  }
}
