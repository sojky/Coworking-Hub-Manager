import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SpaceService } from '../../../services/space-service';
import { Space } from '../../../models/spaces';

type TabType = 'all' | 'pending';

@Component({
  selector: 'app-admin-spaces',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-spaces-component.html',
  styleUrl: './admin-spaces-component.css',
})
export class AdminSpacesComponent implements OnInit {
  spaceService = inject(SpaceService);

  spaces: Space[] = [];
  loading  = false;
  activeTab: TabType = 'pending';
  deletingSpaceId: string | null = null;

  ngOnInit(): void { this.load(); }

  load(): void {
    this.loading = true;
    this.spaceService.getAllSpaces().subscribe(data => {
      this.spaces  = data;
      this.loading = false;
    });
  }

  get pending(): Space[] { return this.spaces.filter(s => !s.isApproved); }
  get approved(): Space[] { return this.spaces.filter(s => s.isApproved); }
  get displayed(): Space[] { return this.activeTab === 'pending' ? this.pending : this.spaces; }

  approve(space: Space): void {
    this.spaceService.approveSpace(space._id).subscribe(() => {
      space.isApproved = true;
    });
  }

  confirmDelete(id: string): void { this.deletingSpaceId = id; }
  cancelDelete(): void { this.deletingSpaceId = null; }

  deleteSpace(): void {
    if (!this.deletingSpaceId) return;
    this.spaceService.deleteSpace(this.deletingSpaceId).subscribe(() => {
      this.spaces = this.spaces.filter(s => s._id !== this.deletingSpaceId);
      this.deletingSpaceId = null;
    });
  }

  elementCount(space: Space): number {
    return 1 + (space.offices?.length ?? 0) + (space.conferenceRooms?.length ?? 0);
  }
}