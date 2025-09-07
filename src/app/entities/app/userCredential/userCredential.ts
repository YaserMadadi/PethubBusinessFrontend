
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { CredentialConfirmation } from '../credentialConfirmation';
import { BusinessOwnerProfile } from '../../core/businessOwnerProfile';
import { Staff } from '../../core/staff';



export class UserCredential extends BaseEntity implements IBaseEntity<UserCredential> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, UserCredential.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'userCredential', 'اطلاعات امنیتی');

  //endregion

  //#region Fields

	public email: string = '';
	
	public password?: string[] = [];
	
	public salt?: string[] = [];
	
	public isVerified?: boolean = false;
	
	public isActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  public listOfCredentialConfirmation: CredentialConfirmation[] = [];
	
	public listOfBusinessOwnerProfile: BusinessOwnerProfile[] = [];
	
	public listOfStaff: Staff[] = [];

  //#endregion

  public static Validate(userCredential: UserCredential) : boolean {
    let result = 
      Validator.Validate(userCredential.email) &&
		Validator.Validate(userCredential.descriptor);

    if(result === false)
      console.log('UserCredential is unvalid : ', userCredential);

    return result;
  }
}
