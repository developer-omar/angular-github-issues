import { environment } from 'src/environments/environment';
import { getIssueByNumber } from './get-issue-by-number.action';

const mockIssue = {
  id: 1,
  number: 123,
  title: 'Test issue',
  body: 'Test body',
};

const BASE_URL = environment.baseUrl;

describe('getIssueByNumber', () => {
  const mockIssueNumber = '123';
  let originalFetch: typeof window.fetch;

  beforeEach(() => {
    originalFetch = window.fetch;
  });

  afterEach(() => {
    window.fetch = originalFetch;
  });

  it('Should fetch and return an issue successfully', async () => {
    window.fetch = vi.fn().mockResolvedValue({
      ok: true,
      json: () => Promise.resolve(mockIssue),
    });

    const result = await getIssueByNumber(mockIssueNumber);

    expect(window.fetch).toHaveBeenCalledWith(`${BASE_URL}/issues/${mockIssueNumber}`, {
      headers: {
        Authorization: `Bearer ${environment.githubToken}`,
      },
    });

    expect(result).toEqual(mockIssue);
  }, 10000);

  it('Should throw an error when response is not ok', async () => {
    window.fetch = vi.fn().mockRejectedValue({
      ok: false,
      status: 404,
      json: vi.fn(),
    });
    // const response = await getIssueByNumber(mockIssueNumber);
    // console.log({ response });

    await expect(getIssueByNumber(mockIssueNumber)).rejects.toBe(
      `Exception: can't load issues ${mockIssueNumber}`,
    );
  });

  it('Should throw an error when fetch fails', async () => {
    window.fetch = vi.fn().mockRejectedValue(new Error('Network Error'));
    // const response = await getIssueByNumber(mockIssueNumber);
    // console.log({ response });

    await expect(getIssueByNumber(mockIssueNumber)).rejects.toBe(
      `Exception: can't load issues ${mockIssueNumber}`,
    );
  });
});
