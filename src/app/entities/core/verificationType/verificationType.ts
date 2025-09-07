
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { BusinessVerificationCode } from '../businessVerificationCode';



export class VerificationType extends BaseEntity implements IBaseEntity<VerificationType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, VerificationType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'verificationType', 'انواع تایید');

  //endregion

  //#region Fields

	public title: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfBusinessVerificationCode: BusinessVerificationCode[] = [];

  //#endregion

  public static Validate(verificationType: VerificationType) : boolean {
    let result = 
      Validator.Validate(verificationType.title) &&
		Validator.Validate(verificationType.descriptor);

    if(result === false)
      console.log('VerificationType is unvalid : ', verificationType);

    return result;
  }
}
