
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { Gender } from '../gender';
import { UserCredential } from '../../app/userCredential';

import { Business } from '../business';
import { BusinessOwnerMessage } from '../businessOwnerMessage';
import { BusinessVerificationCode } from '../businessVerificationCode';
import { DiscountCredit } from '../../trade/discountCredit';



export class BusinessOwnerProfile extends BaseEntity implements IBaseEntity<BusinessOwnerProfile> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessOwnerProfile.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessOwnerProfile', 'پروفایل صاحب بیزینس');

  //endregion

  //#region Fields

	public userCredential?: UserCredential = new UserCredential();
	
	public code: number = 0;
	
	public gender?: Gender = new Gender();
	
	public firstName: string = '';
	
	public lastName: string = '';
	
	public email: string = '';
	
	public phoneNumber: string = '';
	
	public aboutMe: string = '';
	
	public emailIsVerified?: boolean = false;
	
	public phoneNumberIsVerified?: boolean = false;
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfBusiness: Business[] = [];
	
	public listOfBusinessOwnerMessage: BusinessOwnerMessage[] = [];
	
	public listOfBusinessVerificationCode: BusinessVerificationCode[] = [];
	
	public listOfDiscountCredit: DiscountCredit[] = [];

  //#endregion

  public static Validate(businessOwnerProfile: BusinessOwnerProfile) : boolean {
    let result = 
      Validator.Validate(businessOwnerProfile.userCredential) &&
		Validator.Validate(businessOwnerProfile.gender) &&
		Validator.Validate(businessOwnerProfile.firstName) &&
		Validator.Validate(businessOwnerProfile.lastName) &&
		Validator.Validate(businessOwnerProfile.email) &&
		Validator.Validate(businessOwnerProfile.phoneNumber) &&
		Validator.Validate(businessOwnerProfile.aboutMe) &&
		Validator.Validate(businessOwnerProfile.descriptor);

    if(result === false)
      console.log('BusinessOwnerProfile is unvalid : ', businessOwnerProfile);

    return result;
  }
}
