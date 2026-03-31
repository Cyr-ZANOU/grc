import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { NotificationService } from './notification.service';
import { Notification } from './notification.entity';
import { CreateNotificationDto } from './create-notification.dto';

@ApiTags('Notification')
@Controller('notification')
export class NotificationController {
  constructor(private readonly service: NotificationService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une notification' })
  @ApiResponse({ type: Notification })
  create(@Body() createDto: CreateNotificationDto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister toutes les notifications' })
  @ApiResponse({ type: [Notification] })
  findAll() {
    return this.service.findAll();
  }

  @Get('unread')
  @ApiOperation({ summary: 'Lister les notifications non lues' })
  @ApiResponse({ type: [Notification] })
  findUnread() {
    return this.service.findUnread();
  }

  @Get('count')
  @ApiOperation({ summary: 'Compter les notifications non lues' })
  countUnread() {
    return this.service.countUnread();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une notification par uuid' })
  @ApiResponse({ type: Notification })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch('mark-all-read')
  @ApiOperation({ summary: 'Marquer toutes les notifications comme lues' })
  markAllAsRead() {
    return this.service.markAllAsRead();
  }

  @Patch(':id/read')
  @ApiOperation({ summary: 'Marquer une notification comme lue' })
  @ApiResponse({ type: Notification })
  markAsRead(@Param('id') id: string) {
    return this.service.markAsRead(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une notification' })
  @ApiResponse({ type: Notification })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une notification' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }

  @Post('generate')
  @ApiOperation({ summary: 'Générer manuellement les alertes' })
  generate() {
    return this.service.generateAlerts();
  }
}
