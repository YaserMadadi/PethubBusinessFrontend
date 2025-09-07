

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveBuilder } from '.';

import { StaffRoleSuspensionService } from '../staffRoleSuspension';


@Injectable({ providedIn: 'root' })
export class StaffRoleSuspensionResolveService extends Service<StaffRoleSuspensionResolve> implements IService<StaffRoleSuspensionResolve> {

  constructor(){
    super(StaffRoleSuspensionResolve.Info, inject(StaffRoleSuspensionResolveBuilder));
  }

  public staffRoleSuspensionService: StaffRoleSuspensionService = inject(StaffRoleSuspensionService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<StaffRoleSuspensionResolve> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<StaffRoleSuspensionResolve[]> {
    return super.RetrieveAll();
  }

  override Save(staffRoleSuspensionResolve: StaffRoleSuspensionResolve): Observable<StaffRoleSuspensionResolve> {
    if (!StaffRoleSuspensionResolve.Validate(staffRoleSuspensionResolve)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staffRoleSuspensionResolve);
    }
    return super.Save(staffRoleSuspensionResolve);
  }

  override SaveAttached(staffRoleSuspensionResolve: StaffRoleSuspensionResolve): Observable<StaffRoleSuspensionResolve> {
    if (!StaffRoleSuspensionResolve.Validate(staffRoleSuspensionResolve)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staffRoleSuspensionResolve);
    }
    return super.SaveAttached(staffRoleSuspensionResolve);
  }

  override SaveCollection(staffRoleSuspensionResolveList: StaffRoleSuspensionResolve[]): Observable<Result> {
    return super.SaveCollection(staffRoleSuspensionResolveList);
  }

  override Delete(staffRoleSuspensionResolve: StaffRoleSuspensionResolve): Observable<boolean> {
    return super.Delete(staffRoleSuspensionResolve);
  }

  override Seek(staffRoleSuspensionResolve: StaffRoleSuspensionResolve = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<StaffRoleSuspensionResolve[]> {
    return super.Seek(staffRoleSuspensionResolve); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(staffRoleSuspensionResolve: StaffRoleSuspensionResolve): Observable<StaffRoleSuspensionResolve> {
    return super.SeekLast(staffRoleSuspensionResolve);
  }

  override SeekByValue(value: string = ''): Observable<StaffRoleSuspensionResolve[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
