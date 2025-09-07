
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { BusinessOwnerProfile } from '../businessOwnerProfile';
import { Staff } from '../staff';
import { UserProfile } from '../userProfile';



export class Gender extends BaseEntity implements IBaseEntity<Gender> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Gender.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'gender', 'جنسیت');

  //endregion

  //#region Fields

	public title: string = '';
	
	public prefix: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfBusinessOwnerProfile: BusinessOwnerProfile[] = [];
	
	public listOfStaff: Staff[] = [];
	
	public listOfUserProfile: UserProfile[] = [];

  //#endregion

  public static Validate(gender: Gender) : boolean {
    let result = 
      Validator.Validate(gender.title) &&
		Validator.Validate(gender.prefix) &&
		Validator.Validate(gender.descriptor);

    if(result === false)
      console.log('Gender is unvalid : ', gender);

    return result;
  }
}
