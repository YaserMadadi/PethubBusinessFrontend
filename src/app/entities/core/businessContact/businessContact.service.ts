

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { BusinessContact, BusinessContactBuilder } from '.';

import { BusinessService } from '../business';
import { ContactTypeService } from '../contactType';


@Injectable({ providedIn: 'root' })
export class BusinessContactService extends Service<BusinessContact> implements IService<BusinessContact> {

  constructor(){
    super(BusinessContact.Info, inject(BusinessContactBuilder));
  }

  public businessService: BusinessService = inject(BusinessService);

	public contactTypeService: ContactTypeService = inject(ContactTypeService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<BusinessContact> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<BusinessContact[]> {
    return super.RetrieveAll();
  }

  override Save(businessContact: BusinessContact): Observable<BusinessContact> {
    if (!BusinessContact.Validate(businessContact)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessContact);
    }
    return super.Save(businessContact);
  }

  override SaveAttached(businessContact: BusinessContact): Observable<BusinessContact> {
    if (!BusinessContact.Validate(businessContact)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(businessContact);
    }
    return super.SaveAttached(businessContact);
  }

  override SaveCollection(businessContactList: BusinessContact[]): Observable<Result> {
    return super.SaveCollection(businessContactList);
  }

  override Delete(businessContact: BusinessContact): Observable<boolean> {
    return super.Delete(businessContact);
  }

  override Seek(businessContact: BusinessContact = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<BusinessContact[]> {
    return super.Seek(businessContact); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(businessContact: BusinessContact): Observable<BusinessContact> {
    return super.SeekLast(businessContact);
  }

  override SeekByValue(value: string = ''): Observable<BusinessContact[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
