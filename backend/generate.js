const fs = require('fs');
const path = require('path');

const diagram = [
  { name: 'ActifInformationnel', props: [{ n: 'nom', t: 'string' }, { n: 'description', t: 'string' }, { n: 'type', t: 'string' }] },
  { name: 'Utilisateur', props: [{ n: 'email', t: 'string' }, { n: 'npi', t: 'string' }] },
  { name: 'Role', props: [{ n: 'nom', t: 'string' }] },
  { name: 'Permission', props: [{ n: 'nom', t: 'string' }, { n: 'code', t: 'string' }, { n: 'description', t: 'string' }] },
  { name: 'AffectationActif', props: [{ n: 'dateDebut', t: 'Date' }, { n: 'dateFin', t: 'Date' }] },
  { name: 'Statut', props: [{ n: 'nom', t: 'string' }] },
  { name: 'CampagneEvaluation', props: [{ n: 'nom', t: 'string' }, { n: 'dateDebut', t: 'Date' }, { n: 'dateFin', t: 'Date' }] },
  { name: 'Criticite', props: [{ n: 'nom', t: 'string' }] },
  { name: 'QualificationCriticite', props: [{ n: 'question', t: 'string' }, { n: 'description', t: 'string' }] },
  { name: 'NiveauDeCriticite', props: [{ n: 'nom', t: 'string' }, { n: 'valeur', t: 'number' }, { n: 'coef', t: 'number' }] },
  { name: 'NiveauDeCriticiteQualificationCriticite', props: [{ n: 'description', t: 'string' }] },
  { name: 'EvaluationCriticite', props: [{ n: 'ordre', t: 'number' }, { n: 'dateEvaluation', t: 'Date' }] },
  { name: 'NoteCriticite', props: [{ n: 'valeur', t: 'number' }, { n: 'dateNote', t: 'Date' }] },
  { name: 'Conformite', props: [{ n: 'name', t: 'string' }, { n: 'code', t: 'string' }] },
  { name: 'QualificationConformite', props: [{ n: 'questions', t: 'string' }] },
  { name: 'EvaluationConformite', props: [{ n: 'ordre', t: 'number' }, { n: 'dateEvaluation', t: 'Date' }] },
  { name: 'NoteConformite', props: [{ n: 'valeur', t: 'number' }, { n: 'dateNote', t: 'Date' }] },
  { name: 'MesureDeConformite', props: [{ n: 'name', t: 'string' }, { n: 'description', t: 'string' }] },
  { name: 'EtapeMesureDeConformite', props: [{ n: 'name', t: 'string' }, { n: 'description', t: 'string' }] },
  { name: 'MiseEnConformite', props: [{ n: 'description', t: 'string' }, { n: 'dateCible', t: 'Date' }, { n: 'dateRealisation', t: 'Date' }] },
  { name: 'EtapeMiseEnConformite', props: [{ n: 'description', t: 'string' }, { n: 'dateCible', t: 'Date' }, { n: 'dateRealisation', t: 'Date' }, { n: 'ordre', t: 'number' }, { n: 'preuve', t: 'string' }] },
  { name: 'Organisation', props: [{ n: 'nom', t: 'string' }, { n: 'type', t: 'string' }, { n: 'dateCreation', t: 'Date' }] },
];

function camelCase(str) { return str[0].toLowerCase() + str.slice(1); }
function dashCase(str) { return str.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase(); }
function getTypeOrmType(type) {
  if (type === 'string') return 'varchar';
  if (type === 'number') return 'float';
  if (type === 'Date') return 'timestamp';
  return 'varchar';
}

const moduleNames = [];

for (const entity of diagram) {
  const cName = entity.name;
  const lName = camelCase(cName);
  const dName = dashCase(cName);
  const dir = path.join(__dirname, 'src', dName);

  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

  const propsStr = entity.props.map(p => `  @ApiProperty()
  @Column({ type: '${getTypeOrmType(p.t)}', nullable: true })
  ${p.n}: ${p.t.toLowerCase() === 'date' ? 'Date' : p.t};`).join('\n\n');

  const dtoPropsStr = entity.props.map(p => `  @ApiPropertyOptional()
  ${p.n}?: ${p.t.toLowerCase() === 'date' ? 'Date' : p.t};`).join('\n');

  // ENTITY
  fs.writeFileSync(path.join(dir, `${dName}.entity.ts`), `import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity()
export class ${cName} {
  @ApiProperty()
  @PrimaryGeneratedColumn('uuid')
  id: string;

${propsStr}
}
`);

  // DTO
  fs.writeFileSync(path.join(dir, `create-${dName}.dto.ts`), `import { ApiPropertyOptional } from '@nestjs/swagger';

export class Create${cName}Dto {
${dtoPropsStr}
}
`);

  // SERVICE
  fs.writeFileSync(path.join(dir, `${dName}.service.ts`), `import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ${cName} } from './${dName}.entity';
import { Create${cName}Dto } from './create-${dName}.dto';

@Injectable()
export class ${cName}Service {
  constructor(
    @InjectRepository(${cName})
    private readonly repository: Repository<${cName}>,
  ) {}

  findAll() {
    return this.repository.find();
  }

  findOne(id: string) {
    return this.repository.findOneBy({ id });
  }

  create(createDto: Create${cName}Dto) {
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
}
`);

  // CONTROLLER
  fs.writeFileSync(path.join(dir, `${dName}.controller.ts`), `import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { ${cName}Service } from './${dName}.service';
import { ${cName} } from './${dName}.entity';
import { Create${cName}Dto } from './create-${dName}.dto';

@ApiTags('${cName}')
@Controller('${dName}')
export class ${cName}Controller {
  constructor(private readonly service: ${cName}Service) {}

  @Post()
  @ApiOperation({ summary: 'Créer un element' })
  @ApiResponse({ type: ${cName} })
  create(@Body() createDto: Create${cName}Dto) {
    return this.service.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Lister tous les elements' })
  @ApiResponse({ type: [${cName}] })
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer un element par uuid' })
  @ApiResponse({ type: ${cName} })
  findOne(@Param('id') id: string) {
    return this.service.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un element' })
  @ApiResponse({ type: ${cName} })
  update(@Param('id') id: string, @Body() updateDto: any) {
    return this.service.update(id, updateDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un element' })
  remove(@Param('id') id: string) {
    return this.service.remove(id);
  }
}
`);

  // MODULE
  fs.writeFileSync(path.join(dir, `${dName}.module.ts`), `import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ${cName}Service } from './${dName}.service';
import { ${cName}Controller } from './${dName}.controller';
import { ${cName} } from './${dName}.entity';

@Module({
  imports: [TypeOrmModule.forFeature([${cName}])],
  controllers: [${cName}Controller],
  providers: [${cName}Service]
})
export class ${cName}Module {}
`);

  moduleNames.push({ cName, dName });
}

// Generate an AppModule snippet
const importsListStr = moduleNames.map(m => `import { ${m.cName}Module } from './${m.dName}/${m.dName}.module';
import { ${m.cName} } from './${m.dName}/${m.dName}.entity';`).join('\n');

const modulesArrStr = moduleNames.map(m => `    ${m.cName}Module,`).join('\n');
const entitiesArrStr = moduleNames.map(m => `      ${m.cName},`).join('\n');

const appModuleStr = `import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
${importsListStr}

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL || 'postgresql://grc_user:grc_password@localhost:5432/grc_db',
      autoLoadEntities: true,
      synchronize: true, // Use only in dev
    }),
${modulesArrStr}
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
`;

fs.writeFileSync(path.join(__dirname, 'src', 'app.module.ts'), appModuleStr);
console.log('Successfully generated complete architecture!');
