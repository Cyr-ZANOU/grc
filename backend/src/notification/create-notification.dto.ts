import { ApiPropertyOptional } from '@nestjs/swagger';
import { TypeNotification, SeveriteNotification } from '../common/enums/notification.enum';

export class CreateNotificationDto {
  @ApiPropertyOptional({ enum: TypeNotification })
  type?: TypeNotification;

  @ApiPropertyOptional()
  titre?: string;

  @ApiPropertyOptional()
  message?: string;

  @ApiPropertyOptional()
  lue?: boolean;

  @ApiPropertyOptional()
  lien?: string;

  @ApiPropertyOptional({ enum: SeveriteNotification })
  severite?: SeveriteNotification;
}
