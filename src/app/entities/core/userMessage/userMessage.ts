
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';

import { MessageType } from '../../app/messageType';
import { UserProfile } from '../userProfile';




export class UserMessage extends BaseEntity implements IBaseEntity<UserMessage> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, UserMessage.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'userMessage', 'پیام');

  //endregion

  //#region Fields

	public userProfile?: UserProfile = new UserProfile();
	
	public title: string = '';
	
	public context: string = '';
	
	public messageType?: MessageType = new MessageType();
	
	public sendDate?: Date = new Date();
	
	public viewDate?: Date = new Date();

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(userMessage: UserMessage) : boolean {
    let result = 
      Validator.Validate(userMessage.userProfile) &&
		Validator.Validate(userMessage.title) &&
		Validator.Validate(userMessage.context) &&
		Validator.Validate(userMessage.messageType) &&
		Validator.Validate(userMessage.descriptor);

    if(result === false)
      console.log('UserMessage is unvalid : ', userMessage);

    return result;
  }
}
