import { Workplace } from '../dto/workplace.enum';

export class WorkplaceMapper {
  private static readonly mapper: Record<Workplace, string> = {
    [Workplace.ESCRITORIO_OSCAR]: 'Escritório Oscar',
    [Workplace.ESCRITORIO_PAULISTA]: 'Escritório Paulista',
    [Workplace.LOJA_IBIRAPUERA]: 'Loja Ibirapuera',
    [Workplace.LOJA_HIGIENOPOLIS]: 'Loja Higienópolis',
    [Workplace.LOJA_CAMPINAS]: 'Loja Campinas',
    [Workplace.LOJA_ANALIA]: 'Loja Anália Franco',
  };

  public static toName(workplace: Workplace): string {
    return this.mapper[workplace];
  }
}
