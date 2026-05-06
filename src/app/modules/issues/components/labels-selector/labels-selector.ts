import { Component, input } from '@angular/core';
import { GithubLabel } from '../../interfaces/github-label.interface';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'issues-labels-selector',
  imports: [NgStyle],
  templateUrl: './labels-selector.html',
})
export class LabelsSelector {
  labels = input.required<GithubLabel[]>();
}
