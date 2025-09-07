
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Gender } from '../gender';

import { BusinessReview } from '../businessReview';
import { UserMessage } from '../userMessage';



export class UserProfile extends BaseEntity implements IBaseEntity<UserProfile> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, UserProfile.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'userProfile', 'پروفایل کاربر');

  //endregion

  //#region Fields

	public gender?: Gender = new Gender();
	
	public firstName: string = '';
	
	public lastName: string = '';
	
	public countryCode: string = '';
	
	public phoneNumber: string = '';
	
	public phoneNumberIsVerified?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfBusinessReview: BusinessReview[] = [];
	
	public listOfUserMessage: UserMessage[] = [];

  //#endregion

  public static Validate(userProfile: UserProfile) : boolean {
    let result = 
      Validator.Validate(userProfile.gender) &&
		Validator.Validate(userProfile.firstName) &&
		Validator.Validate(userProfile.lastName) &&
		Validator.Validate(userProfile.countryCode) &&
		Validator.Validate(userProfile.phoneNumber) &&
		Validator.Validate(userProfile.descriptor);

    if(result === false)
      console.log('UserProfile is unvalid : ', userProfile);

    return result;
  }
}
