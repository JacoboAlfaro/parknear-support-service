export class CreateSupportDto {
  id!: string;
  documento_usuario!: string;
  mensaje!: string;
  fecha!: Date;
  estado!: 'ABIERTO' | 'CERRADO' | 'EN_PROCESO';
}