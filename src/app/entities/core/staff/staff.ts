
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Gender } from '../gender';
import { UserCredential } from '../../app/userCredential';

import { StaffPermission } from '../staffPermission';
import { StaffRole } from '../staffRole';



export class Staff extends BaseEntity implements IBaseEntity<Staff> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Staff.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'staff', 'پرسنل');

  //endregion

  //#region Fields

	public userCredential?: UserCredential = new UserCredential();
	
	public gender?: Gender = new Gender();
	
	public firstName: string = '';
	
	public lastName: string = '';
	
	public email: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfStaffPermission: StaffPermission[] = [];
	
	public listOfStaffRole: StaffRole[] = [];

  //#endregion

  public static Validate(staff: Staff) : boolean {
    let result = 
      Validator.Validate(staff.userCredential) &&
		Validator.Validate(staff.gender) &&
		Validator.Validate(staff.firstName) &&
		Validator.Validate(staff.lastName) &&
		Validator.Validate(staff.email) &&
		Validator.Validate(staff.descriptor);

    if(result === false)
      console.log('Staff is unvalid : ', staff);

    return result;
  }
}
