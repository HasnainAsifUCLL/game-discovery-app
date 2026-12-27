import { withTimeout } from '../../../src/services/withTimeout';

describe('Unit: withTimeout', () => {
  it('TC-73: gives back the value when the request is fast enough', () => {
    return withTimeout(Promise.resolve('games'), 200).then((value) => {
      expect(value).to.eq('games');
    });
  });

  it('TC-73: passes on the error of a request that fails', () => {
    return withTimeout(Promise.reject(new Error('boom')), 200).then(
      () => {
        throw new Error('should have failed');
      },
      (error: Error) => {
        expect(error.message).to.eq('boom');
      },
    );
  });

  it('TC-73: ends with the no connection error when the request takes too long', () => {
    const neverEnds = new Promise<string>(() => {});
    return withTimeout(neverEnds, 50).then(
      () => {
        throw new Error('should have timed out');
      },
      (error: Error) => {
        expect(error.message).to.eq('error.noConnection');
      },
    );
  });
});
