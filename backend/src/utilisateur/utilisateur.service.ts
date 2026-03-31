import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Utilisateur } from './utilisateur.entity';
import { CreateUtilisateurDto } from './create-utilisateur.dto';
import { AffectationActif } from '../affectation-actif/affectation-actif.entity';

@Injectable()
export class UtilisateurService {
  constructor(
    @InjectRepository(Utilisateur)
    private readonly repository: Repository<Utilisateur>,
    @InjectRepository(AffectationActif)
    private readonly affectationRepository: Repository<AffectationActif>,
  ) { }

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  findByEmailOrNpi(identifier: string) {
    return this.repository.findOne({
      where: [
        { email: identifier },
        { npi: identifier }
      ]
    });
  }

  create(createDto: CreateUtilisateurDto) {
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    await this.repository.delete(id);
  }

  async getPermissions(userId: string): Promise<{ roles: string[]; permissions: string[] }> {
    const affectations = await this.affectationRepository.find({
      where: { utilisateur: { id: userId } },
    });

    const rolesSet = new Set<string>();
    const permissionsSet = new Set<string>();

    for (const aff of affectations) {
      if (aff.role) {
        rolesSet.add(aff.role.nom);
        if (aff.role.permissions) {
          for (const perm of aff.role.permissions) {
            permissionsSet.add(perm.code);
          }
        }
      }
    }

    return {
      roles: Array.from(rolesSet),
      permissions: Array.from(permissionsSet),
    };
  }
}
