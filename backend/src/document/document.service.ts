import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Document } from './document.entity';
import { CreateDocumentDto } from './create-document.dto';
import { CategorieDocument } from '../common/enums/categorie-document.enum';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DocumentService {
  constructor(
    @InjectRepository(Document)
    private readonly repository: Repository<Document>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  async findOne(id: string) {
    const doc = await this.repository.findOneBy({ id });
    if (!doc) throw new NotFoundException(`Document ${id} introuvable`);
    return doc;
  }

  create(createDto: CreateDocumentDto) {
    const entity = this.repository.create(createDto as any);
    return this.repository.save(entity);
  }

  async update(id: string, updateDto: any) {
    await this.repository.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: string) {
    const doc = await this.findOne(id);
    // Supprimer le fichier physique
    const filePath = path.join(process.cwd(), 'uploads', doc.fichier);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    await this.repository.delete(id);
  }

  findByActif(actifId: string) {
    return this.repository.find({ where: { actifId } });
  }

  findByCategorie(categorie: CategorieDocument) {
    return this.repository.find({ where: { categorie } });
  }
}
