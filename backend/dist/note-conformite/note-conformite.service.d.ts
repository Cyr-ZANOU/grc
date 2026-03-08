import { Repository } from 'typeorm';
import { NoteConformite } from './note-conformite.entity';
import { CreateNoteConformiteDto } from './create-note-conformite.dto';
export declare class NoteConformiteService {
    private readonly repository;
    constructor(repository: Repository<NoteConformite>);
    findAll(): Promise<NoteConformite[]>;
    findOne(id: string): Promise<NoteConformite | null>;
    findByEvaluationId(evaluationId: string): Promise<NoteConformite[]>;
    create(createDto: CreateNoteConformiteDto): Promise<NoteConformite[]>;
    update(id: string, updateDto: any): Promise<NoteConformite | null>;
    remove(id: string): Promise<void>;
}
