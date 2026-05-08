// import { sleep } from '@helpers/sleep';
import { environment } from 'src/environments/environment';
import { GithubIssue } from '../interfaces/github-issue.interface';

const BASE_URL = environment.baseUrl;
const GITHUB_TOKEN = environment.githubToken;

export const getIssueByNumber = async (issueNumber: string): Promise<GithubIssue> => {
  // console.log('GetIssue By Number Called');

  // await sleep(1500);

  try {
    const resp = await fetch(`${BASE_URL}/issues/${issueNumber}`, {
      headers: {
        Authorization: `Bearer ${GITHUB_TOKEN}`,
      },
    });
    if (!resp.ok) throw `Can't load issue ${issueNumber}`;
    const issue: GithubIssue = await resp.json();
    // console.log({ issue });

    return issue;
  } catch (error) {
    throw `Exception: can't load issues ${issueNumber}`;
  }
};
