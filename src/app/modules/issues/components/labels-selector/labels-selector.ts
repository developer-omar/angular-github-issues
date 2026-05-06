import { Component, inject, input } from '@angular/core';
import { GithubLabel } from '../../interfaces/github-label.interface';
import { NgStyle } from '@angular/common';
import { IssuesService } from '../../services/issues-service';

@Component({
  selector: 'issues-labels-selector',
  imports: [NgStyle],
  templateUrl: './labels-selector.html',
})
export class LabelsSelector {
  labels = input.required<GithubLabel[]>();
  issuesService = inject(IssuesService);

  isSelected(labelName: string) {
    return this.issuesService.selectedLabels().has(labelName);
  }

  onToggleLabel(labelName: string) {
    this.issuesService.toggleLabel(labelName);
  }
}
