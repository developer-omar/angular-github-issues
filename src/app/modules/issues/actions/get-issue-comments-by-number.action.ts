import { sleep } from '@helpers/sleep';
import { environment } from 'src/environments/environment';
import { GithubIssue } from '../interfaces/github-issue.interface';

const BASE_URL = environment.baseUrl;
const GITHUB_TOKEN = environment.githubToken;

export const getIssueCommentsByNumber = async (issueNumber: string): Promise<GithubIssue[]> => {
  // await sleep(1500);
  try {
    const resp = await fetch(`${BASE_URL}/issues/${issueNumber}/comments`, {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      },
    });
    if (!resp.ok) throw "Can't load comments";
    const issues: GithubIssue[] = await resp.json();
    // console.log({ issues });

    return issues;
  } catch (error) {
    throw "Exception: Can't load comments";
  }
};
