

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { UserMessage, UserMessageBuilder } from '.';

import { MessageTypeService } from '../../app/messageType';
import { UserProfileService } from '../userProfile';


@Injectable({ providedIn: 'root' })
export class UserMessageService extends Service<UserMessage> implements IService<UserMessage> {

  constructor(){
    super(UserMessage.Info, inject(UserMessageBuilder));
  }

  public messageTypeService: MessageTypeService = inject(MessageTypeService);

	public userProfileService: UserProfileService = inject(UserProfileService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<UserMessage> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<UserMessage[]> {
    return super.RetrieveAll();
  }

  override Save(userMessage: UserMessage): Observable<UserMessage> {
    if (!UserMessage.Validate(userMessage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(userMessage);
    }
    return super.Save(userMessage);
  }

  override SaveAttached(userMessage: UserMessage): Observable<UserMessage> {
    if (!UserMessage.Validate(userMessage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(userMessage);
    }
    return super.SaveAttached(userMessage);
  }

  override SaveCollection(userMessageList: UserMessage[]): Observable<Result> {
    return super.SaveCollection(userMessageList);
  }

  override Delete(userMessage: UserMessage): Observable<boolean> {
    return super.Delete(userMessage);
  }

  override Seek(userMessage: UserMessage = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<UserMessage[]> {
    return super.Seek(userMessage); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(userMessage: UserMessage): Observable<UserMessage> {
    return super.SeekLast(userMessage);
  }

  override SeekByValue(value: string = ''): Observable<UserMessage[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
