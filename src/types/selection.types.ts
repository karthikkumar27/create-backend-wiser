import type {
  LanguageId,
  FrameworkId,
  PackageManagerId,
  DatabaseType,
  DatabaseId,
  ExtraId,
} from "./ecosystem.types.js";

export interface UserSelection {
  projectName: string;
  outputDir: string;
  language: LanguageId;
  framework: FrameworkId;
  packageManager: PackageManagerId;
  databaseType: DatabaseType;
  database: DatabaseId;
  orm: ORMId;
  extras: ExtraId[];
  generateTSD: boolean;
}

export interface TemplateManifestFile {
  template: string;
  output: string;
  condition?: string;
}

export interface TemplateManifest {
  framework: string;
  language: string;
  files: TemplateManifestFile[];
  sharedFiles: TemplateManifestFile[];
  directories: string[];
}
