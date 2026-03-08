import { NoteConformiteService } from './note-conformite.service';
import { NoteConformite } from './note-conformite.entity';
import { CreateNoteConformiteDto } from './create-note-conformite.dto';
export declare class NoteConformiteController {
    private readonly service;
    constructor(service: NoteConformiteService);
    create(createDto: CreateNoteConformiteDto): Promise<NoteConformite[]>;
    findAll(): Promise<NoteConformite[]>;
    findByEvaluationId(evaluationId: string): Promise<NoteConformite[]>;
    findOne(id: string): Promise<NoteConformite | null>;
    update(id: string, updateDto: any): Promise<NoteConformite | null>;
    remove(id: string): Promise<void>;
}
