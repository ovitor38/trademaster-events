import { Workplace } from '../../../../src/modules/users/dto/workplace.enum';
import { WorkplaceEntity } from '../../../../src/modules/workplaces/entities/workplace.entity';
import { WorkplaceMapper } from '../../../../src/modules/workplaces/mapper/workplace.mapper';
import { WorkplaceModel } from '../../../../src/modules/workplaces/models/workplace.model';

export class WorkplaceFactory {
  constructor() {}

  static getWorkplaceMap(): Map<string, WorkplaceModel> {
    const workplaceMap = global.__WORKPLACE_MAP__ as Map<
      string,
      WorkplaceModel
    >;

    if (!workplaceMap) {
      throw new Error(
        'Workplace map is not initialized. Check test app manager.',
      );
    }

    return workplaceMap;
  }

  static getWorkplaceModel(workplace: Workplace): WorkplaceModel {
    const workplaceMap = this.getWorkplaceMap();
    const workplaceModel = workplaceMap.get(workplace);

    if (!workplaceModel) {
      throw new Error(`Workplace ${workplace} not found in the map.`);
    }

    return workplaceModel;
  }

  static getWorkplaceEntity(workplace: Workplace): WorkplaceEntity {
    const workplaceModel = this.getWorkplaceModel(workplace);

    return WorkplaceMapper.toEntity(workplaceModel);
  }
}
