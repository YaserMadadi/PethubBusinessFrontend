

import { Injectable, inject } from '@angular/core';
import { Observable, of } from 'rxjs';

import { IService, Service } from '../../../../core/service';

import { Result, MessageController, MessageSchema } from '../../../../core/tools';

import { StaffRole, StaffRoleBuilder } from '.';

import { RoleService } from '../role';
import { StaffService } from '../staff';


@Injectable({ providedIn: 'root' })
export class StaffRoleService extends Service<StaffRole> implements IService<StaffRole> {

  constructor(){
    super(StaffRole.Info, inject(StaffRoleBuilder));
  }

  public roleService: RoleService = inject(RoleService);

	public staffService: StaffService = inject(StaffService);

  //#region     Abstract Members - Start.

  //#region Methods

  override RetrieveById(id: number): Observable<StaffRole> {
    return super.RetrieveById(id);
  }

  override RetrieveAll(): Observable<StaffRole[]> {
    return super.RetrieveAll();
  }

  override Save(staffRole: StaffRole): Observable<StaffRole> {
    if (!StaffRole.Validate(staffRole)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staffRole);
    }
    return super.Save(staffRole);
  }

  override SaveAttached(staffRole: StaffRole): Observable<StaffRole> {
    if (!StaffRole.Validate(staffRole)) {
      MessageController.ShowMessage(MessageSchema.NoValidEntity);
      return of(staffRole);
    }
    return super.SaveAttached(staffRole);
  }

  override SaveCollection(staffRoleList: StaffRole[]): Observable<Result> {
    return super.SaveCollection(staffRoleList);
  }

  override Delete(staffRole: StaffRole): Observable<boolean> {
    return super.Delete(staffRole);
  }

  override Seek(staffRole: StaffRole = this.builder.BuildSeekInstance(), pageNumber: number = 1): Observable<StaffRole[]> {
    return super.Seek(staffRole); // TODO: find an integrated solution for pageNumber
  }

  override SeekLast(staffRole: StaffRole): Observable<StaffRole> {
    return super.SeekLast(staffRole);
  }

  override SeekByValue(value: string = ''): Observable<StaffRole[]> {
    return super.SeekByValue(value);
  }

	//#endregion

  ////TODO: Load current factory Child based on id !

  // Laod Enums ... 
}
