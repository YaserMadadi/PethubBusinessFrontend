
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';





export class HubMenu extends BaseEntity implements IBaseEntity<HubMenu> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, HubMenu.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('infra', 'hubMenu', 'Hub Menu');

  //endregion

  //#region Fields

	public parentEntity_Id: number = 0;
	
	public parentEntity: string = '';
	
	public parentColumn: string = '';
	
	public referencedEntity_Id: number = 0;
	
	public referencedEntity: string = '';
	
	public referencedColumn: string = '';
	
	public addMethod: string = '';
	
	public addTitle: string = '';
	
	public addMethodIsActive?: boolean = false;
	
	public navigationUrl: string = '';
	
	public navigationTitle: string = '';
	
	public navigationIsActive?: boolean = false;

	//#endregion
    
  //#region Collection Properties

  // No Item...

  //#endregion

  public static Validate(hubMenu: HubMenu) : boolean {
    let result = 
      Validator.Validate(hubMenu.parentColumn) &&
		Validator.Validate(hubMenu.referencedColumn) &&
		Validator.Validate(hubMenu.addMethod) &&
		Validator.Validate(hubMenu.addTitle) &&
		Validator.Validate(hubMenu.navigationUrl) &&
		Validator.Validate(hubMenu.navigationTitle) &&
		Validator.Validate(hubMenu.descriptor);

    if(result === false)
      console.log('HubMenu is unvalid : ', hubMenu);

    return result;
  }
}
