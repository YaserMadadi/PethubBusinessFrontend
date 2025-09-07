
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { BusinessOwnerMessage } from '../../core/businessOwnerMessage';
import { UserMessage } from '../../core/userMessage';



export class MessageType extends BaseEntity implements IBaseEntity<MessageType> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, MessageType.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('app', 'messageType', 'نوع پیام');

  //endregion

  //#region Fields

	public title: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfBusinessOwnerMessage: BusinessOwnerMessage[] = [];
	
	public listOfUserMessage: UserMessage[] = [];

  //#endregion

  public static Validate(messageType: MessageType) : boolean {
    let result = 
      Validator.Validate(messageType.title) &&
		Validator.Validate(messageType.descriptor);

    if(result === false)
      console.log('MessageType is unvalid : ', messageType);

    return result;
  }
}
