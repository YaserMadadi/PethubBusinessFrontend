
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { BusinessOwnerProfile } from '../businessOwnerProfile';
import { VerificationType } from '../verificationType';




export class BusinessVerificationCode extends BaseEntity implements IBaseEntity<BusinessVerificationCode> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessVerificationCode.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessVerificationCode', 'Business Verification Code');

  //endregion

  //#region Fields

	public businessOwnerProfile?: BusinessOwnerProfile = new BusinessOwnerProfile();
	
	public verificationType?: VerificationType = new VerificationType();
	
	public code: string = '';
	
	public generateTime?: Date = new Date();
	
	public expireTime?: Date = new Date();

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessVerificationCode: BusinessVerificationCode) : boolean {
    let result = 
      Validator.Validate(businessVerificationCode.businessOwnerProfile) &&
		Validator.Validate(businessVerificationCode.verificationType) &&
		Validator.Validate(businessVerificationCode.code) &&
		Validator.Validate(businessVerificationCode.descriptor);

    if(result === false)
      console.log('BusinessVerificationCode is unvalid : ', businessVerificationCode);

    return result;
  }
}
