

import { Component, Input, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { AppModalComponent } from '../../../../../core/ui/modal';
import { LookupComponent, EditButtons } from '../../../../../core/ui/components';
import { ForeignkeyLinker } from '../../../../../core/ui/helper';
import { EditUI } from '../../../../../core/ui/baseUI';

import { StaffRoleSuspensionResolve, StaffRoleSuspensionResolveService } from '..';
import { StaffRoleSuspension } from '../../staffRoleSuspension';



@Component({
  selector: 'core-staffRoleSuspensionResolve-edit',
  templateUrl: './staffRoleSuspensionResolve.edit.html',
  styleUrls: ['./staffRoleSuspensionResolve.edit.scss'],
  imports: [
    FormsModule,
    CommonModule,
    AppModalComponent,
    LookupComponent,
    EditButtons,
  ]
})
export class StaffRoleSuspensionResolveEditUI extends EditUI<StaffRoleSuspensionResolve> {
    
  constructor(public override service: StaffRoleSuspensionResolveService = inject(StaffRoleSuspensionResolveService )) {
    super(service); 
    this.staffRoleSuspensionLinker = new ForeignkeyLinker<StaffRoleSuspension>(this.service.staffRoleSuspensionService, true);
  }

  @Input() 
  set staffRoleSuspensionLocked(value: boolean) {
    this.staffRoleSuspensionLinker.locked = value;
  }

  public staffRoleSuspensionLinker: ForeignkeyLinker<StaffRoleSuspension>;

}
