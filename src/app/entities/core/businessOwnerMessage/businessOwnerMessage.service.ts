

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessOwnerMessage, BusinessOwnerMessageBuilder } from '.';

import { BusinessOwnerProfileService } from '../businessOwnerProfile';
import { MessageTypeService } from '../../app/messageType';


@Injectable({ providedIn: 'root' })
export class BusinessOwnerMessageService extends Service<BusinessOwnerMessage> implements IService<BusinessOwnerMessage> {

  constructor(){
    super(BusinessOwnerMessage.Info, inject(BusinessOwnerMessageBuilder));
  }

  public businessOwnerProfileService: BusinessOwnerProfileService = inject(BusinessOwnerProfileService);

	public messageTypeService: MessageTypeService = inject(MessageTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessOwnerMessage> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessOwnerMessage[]> {
    return super.RetrieveAll();
  }

  override Save(businessOwnerMessage: BusinessOwnerMessage): Observable<BusinessOwnerMessage> {
    if (!BusinessOwnerMessage.Validate(businessOwnerMessage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessOwnerMessage);
    }
    return super.Save(businessOwnerMessage);
  }

  override SaveAttached(businessOwnerMessage: BusinessOwnerMessage): Observable<BusinessOwnerMessage> {
    if (!BusinessOwnerMessage.Validate(businessOwnerMessage)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessOwnerMessage);
    }
    return super.SaveAttached(businessOwnerMessage);
  }

  override SaveCollection(businessOwnerMessageList: BusinessOwnerMessage[]): Observable<Result> {
    return super.SaveCollection(businessOwnerMessageList);
  }

  override Delete(businessOwnerMessage: BusinessOwnerMessage): Observable<boolean> {
    return super.Delete(businessOwnerMessage);
  }

  override Seek(businessOwnerMessage: BusinessOwnerMessage = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessOwnerMessage[]> {
    return super.Seek(businessOwnerMessage); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessOwnerMessage: BusinessOwnerMessage): Observable<BusinessOwnerMessage> {
    return super.SeekLast(businessOwnerMessage);
  }

  override SeekByValue(value: string = ''): Observable<BusinessOwnerMessage[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
