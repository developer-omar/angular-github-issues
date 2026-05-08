import { environment } from 'src/environments/environment';
import { getIssueCommentsByNumber } from './get-issue-comments-by-number.action';

const mockComments = [
  {
    id: 1,
    number: 123,
    title: 'Test comment 1',
    body: 'Test body 1',
  },
  {
    id: 2,
    number: 223,
    title: 'Test comment 2',
    body: 'Test body 2',
  },
];

const BASE_URL = environment.baseUrl;

describe('getIssueCommentsByNumber', () => {
  const mockIssueNumber = '123';
  let originalFetch: typeof window.fetch;

  beforeEach(() => {
    originalFetch = window.fetch;
  });

  afterEach(() => {
    window.fetch = originalFetch;
  });

  it('Should fetch and return comments successfully', async () => {
    window.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockComments),
    });

    const result = await getIssueCommentsByNumber(mockIssueNumber);

    expect(window.fetch).toHaveBeenCalledWith(`${BASE_URL}/issues/${mockIssueNumber}/comments`, {
      headers: {
        Authorization: `Bearer ${environment.githubToken}`,
      },
    });

    expect(result).toEqual(mockComments);
  }, 10000);

  it('Should throw an error when response is not ok', async () => {
    window.fetch = vi.fn().mockRejectedValue({
      ok: false,
      status: 404,
      json: vi.fn(),
    });
    // const response = await getIssueByNumber(mockIssueNumber);
    // console.log({ response });

    await expect(getIssueCommentsByNumber(mockIssueNumber)).rejects.toBe(
      `Exception: Can't load comments`,
    );
  });

  it('Should throw an error when fetch fails', async () => {
    window.fetch = vi.fn().mockRejectedValue(new Error('Network Error'));
    // const response = await getIssueByNumber(mockIssueNumber);
    // console.log({ response });

    await expect(getIssueCommentsByNumber(mockIssueNumber)).rejects.toBe(
      `Exception: Can't load comments`,
    );
  });
});
