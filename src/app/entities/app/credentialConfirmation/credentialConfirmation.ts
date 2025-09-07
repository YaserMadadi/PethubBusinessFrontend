
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { UserCredential } from '../userCredential';




export class CredentialConfirmation extends BaseEntity implements IBaseEntity<CredentialConfirmation> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, CredentialConfirmation.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'credentialConfirmation', 'Credential Confirmation');

  //endregion

  //#region Fields

	public userCredential?: UserCredential = new UserCredential();
	
	public code: string = '';
	
	public creationTime?: Date = new Date();
	
	public expireTime?: Date = new Date();
	
	public isDone?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(credentialConfirmation: CredentialConfirmation) : boolean {
    let result = 
      Validator.Validate(credentialConfirmation.userCredential) &&
		Validator.Validate(credentialConfirmation.code) &&
		Validator.Validate(credentialConfirmation.descriptor);

    if(result === false)
      console.log('CredentialConfirmation is unvalid : ', credentialConfirmation);

    return result;
  }
}
