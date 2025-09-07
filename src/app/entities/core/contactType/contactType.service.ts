

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { ContactType, ContactTypeBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class ContactTypeService extends Service<ContactType> implements IService<ContactType> {

  constructor(){
    super(ContactType.Info, inject(ContactTypeBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<ContactType> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<ContactType[]> {
    return super.RetrieveAll();
  }

  override Save(contactType: ContactType): Observable<ContactType> {
    if (!ContactType.Validate(contactType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(contactType);
    }
    return super.Save(contactType);
  }

  override SaveAttached(contactType: ContactType): Observable<ContactType> {
    if (!ContactType.Validate(contactType)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(contactType);
    }
    return super.SaveAttached(contactType);
  }

  override SaveCollection(contactTypeList: ContactType[]): Observable<Result> {
    return super.SaveCollection(contactTypeList);
  }

  override Delete(contactType: ContactType): Observable<boolean> {
    return super.Delete(contactType);
  }

  override Seek(contactType: ContactType = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<ContactType[]> {
    return super.Seek(contactType); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(contactType: ContactType): Observable<ContactType> {
    return super.SeekLast(contactType);
  }

  override SeekByValue(value: string = ''): Observable<ContactType[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
