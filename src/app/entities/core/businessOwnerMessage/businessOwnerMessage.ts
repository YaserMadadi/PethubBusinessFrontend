
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { BusinessOwnerProfile } from '../businessOwnerProfile';
import { MessageType } from '../../app/messageType';




export class BusinessOwnerMessage extends BaseEntity implements IBaseEntity<BusinessOwnerMessage> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, BusinessOwnerMessage.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'businessOwnerMessage', 'Business Owner Message');

  //endregion

  //#region Fields

	public businessOwnerProfile?: BusinessOwnerProfile = new BusinessOwnerProfile();
	
	public title: string = '';
	
	public context: string = '';
	
	public messageType?: MessageType = new MessageType();
	
	public sendDate?: Date = new Date();
	
	public viewDate?: Date = new Date();

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(businessOwnerMessage: BusinessOwnerMessage) : boolean {
    let result = 
      Validator.Validate(businessOwnerMessage.businessOwnerProfile) &&
		Validator.Validate(businessOwnerMessage.title) &&
		Validator.Validate(businessOwnerMessage.context) &&
		Validator.Validate(businessOwnerMessage.messageType) &&
		Validator.Validate(businessOwnerMessage.descriptor);

    if(result === false)
      console.log('BusinessOwnerMessage is unvalid : ', businessOwnerMessage);

    return result;
  }
}
