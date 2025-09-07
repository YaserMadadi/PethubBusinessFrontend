
import { Info, BaseEntity, IBaseEntity } from '../../../../core';
import { Validator } from '../../../../core/tools';


import { Plan } from '../plan';



export class Placement extends BaseEntity implements IBaseEntity<Placement> {
  
  constructor();
  constructor(id: number);
  constructor(id: number, descriptor: string);
  constructor(id: number = 0, descriptor: string = '') {
	
    super(id, descriptor, Placement.Info);
    
  }
    
  

  //region Info

  public static override readonly Info: Info = new Info('core', 'placement', 'جایگاه تبلیغ');

  //endregion

  //#region Fields

	public title: string = '';
	
	public minValue: number = 0;
	
	public maxValue: number = 0;
	
	public description: string = '';

	//#endregion
    
  //#region Collection Properties

  public listOfPlan: Plan[] = [];

  //#endregion

  public static Validate(placement: Placement) : boolean {
    let result = 
      Validator.Validate(placement.title) &&
		Validator.Validate(placement.descriptor);

    if(result === false)
      console.log('Placement is unvalid : ', placement);

    return result;
  }
}
