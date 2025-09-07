

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { StaffRoleSuspension, StaffRoleSuspensionBuilder } from '.';

import { StaffRoleService } from '../staffRole';


@Injectable({ providedIn: 'root' })
export class StaffRoleSuspensionService extends Service<StaffRoleSuspension> implements IService<StaffRoleSuspension> {

  constructor(){
    super(StaffRoleSuspension.Info, inject(StaffRoleSuspensionBuilder));
  }

  public staffRoleService: StaffRoleService = inject(StaffRoleService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<StaffRoleSuspension> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<StaffRoleSuspension[]> {
    return super.RetrieveAll();
  }

  override Save(staffRoleSuspension: StaffRoleSuspension): Observable<StaffRoleSuspension> {
    if (!StaffRoleSuspension.Validate(staffRoleSuspension)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staffRoleSuspension);
    }
    return super.Save(staffRoleSuspension);
  }

  override SaveAttached(staffRoleSuspension: StaffRoleSuspension): Observable<StaffRoleSuspension> {
    if (!StaffRoleSuspension.Validate(staffRoleSuspension)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staffRoleSuspension);
    }
    return super.SaveAttached(staffRoleSuspension);
  }

  override SaveCollection(staffRoleSuspensionList: StaffRoleSuspension[]): Observable<Result> {
    return super.SaveCollection(staffRoleSuspensionList);
  }

  override Delete(staffRoleSuspension: StaffRoleSuspension): Observable<boolean> {
    return super.Delete(staffRoleSuspension);
  }

  override Seek(staffRoleSuspension: StaffRoleSuspension = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<StaffRoleSuspension[]> {
    return super.Seek(staffRoleSuspension); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(staffRoleSuspension: StaffRoleSuspension): Observable<StaffRoleSuspension> {
    return super.SeekLast(staffRoleSuspension);
  }

  override SeekByValue(value: string = ''): Observable<StaffRoleSuspension[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
