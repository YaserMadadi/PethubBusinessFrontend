

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Status, StatusBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class StatusService extends Service<Status> implements IService<Status> {

  constructor(){
    super(Status.Info, inject(StatusBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Status> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Status[]> {
    return super.RetrieveAll();
  }

  override Save(status: Status): Observable<Status> {
    if (!Status.Validate(status)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(status);
    }
    return super.Save(status);
  }

  override SaveAttached(status: Status): Observable<Status> {
    if (!Status.Validate(status)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(status);
    }
    return super.SaveAttached(status);
  }

  override SaveCollection(statusList: Status[]): Observable<Result> {
    return super.SaveCollection(statusList);
  }

  override Delete(status: Status): Observable<boolean> {
    return super.Delete(status);
  }

  override Seek(status: Status = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Status[]> {
    return super.Seek(status); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(status: Status): Observable<Status> {
    return super.SeekLast(status);
  }

  override SeekByValue(value: string = ''): Observable<Status[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
