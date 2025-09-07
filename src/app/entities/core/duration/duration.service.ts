

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Duration, DurationBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class DurationService extends Service<Duration> implements IService<Duration> {

  constructor(){
    super(Duration.Info, inject(DurationBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Duration> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Duration[]> {
    return super.RetrieveAll();
  }

  override Save(duration: Duration): Observable<Duration> {
    if (!Duration.Validate(duration)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(duration);
    }
    return super.Save(duration);
  }

  override SaveAttached(duration: Duration): Observable<Duration> {
    if (!Duration.Validate(duration)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(duration);
    }
    return super.SaveAttached(duration);
  }

  override SaveCollection(durationList: Duration[]): Observable<Result> {
    return super.SaveCollection(durationList);
  }

  override Delete(duration: Duration): Observable<boolean> {
    return super.Delete(duration);
  }

  override Seek(duration: Duration = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Duration[]> {
    return super.Seek(duration); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(duration: Duration): Observable<Duration> {
    return super.SeekLast(duration);
  }

  override SeekByValue(value: string = ''): Observable<Duration[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
