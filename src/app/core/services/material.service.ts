import { Injectable } from '@angular/core';
import { StudyMaterial } from '../../models/material.model';
import { mockMaterials } from '../../mock-data/materials.mock';
import { BaseStoreService } from './base-store.service';

@Injectable({ providedIn: 'root' })
export class MaterialService extends BaseStoreService<StudyMaterial> {
  protected storageKey = 'nursing_materials';
  readonly materials = this.data();

  constructor() {
    super(mockMaterials);
  }

  add(material: StudyMaterial): void {
    this.setData([material, ...this.materials()]);
  }
}
