

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { Placement, PlacementBuilder } from '.';



@Injectable({ providedIn: 'root' })
export class PlacementService extends Service<Placement> implements IService<Placement> {

  constructor(){
    super(Placement.Info, inject(PlacementBuilder));
  }

  

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<Placement> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<Placement[]> {
    return super.RetrieveAll();
  }

  override Save(placement: Placement): Observable<Placement> {
    if (!Placement.Validate(placement)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(placement);
    }
    return super.Save(placement);
  }

  override SaveAttached(placement: Placement): Observable<Placement> {
    if (!Placement.Validate(placement)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(placement);
    }
    return super.SaveAttached(placement);
  }

  override SaveCollection(placementList: Placement[]): Observable<Result> {
    return super.SaveCollection(placementList);
  }

  override Delete(placement: Placement): Observable<boolean> {
    return super.Delete(placement);
  }

  override Seek(placement: Placement = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<Placement[]> {
    return super.Seek(placement); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(placement: Placement): Observable<Placement> {
    return super.SeekLast(placement);
  }

  override SeekByValue(value: string = ''): Observable<Placement[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
