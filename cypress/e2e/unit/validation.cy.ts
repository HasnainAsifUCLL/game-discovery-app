import { isNameTooLong, isValidEmail, MAX_NAME_LENGTH } from '../../../src/utils/validation';

describe('Unit: validation', () => {
  it('TC-61: accepts a normal email address', () => {
    expect(isValidEmail('test@gamediscovery.com')).to.eq(true);
    expect(isValidEmail('first.last+tag@student.ucll.be')).to.eq(true);
  });

  it('TC-61: refuses an email address without @, without a domain or with a space', () => {
    expect(isValidEmail('')).to.eq(false);
    expect(isValidEmail('test')).to.eq(false);
    expect(isValidEmail('test@')).to.eq(false);
    expect(isValidEmail('test@gamediscovery')).to.eq(false);
    expect(isValidEmail('te st@gamediscovery.com')).to.eq(false);
    expect(isValidEmail('test@game discovery.com')).to.eq(false);
  });

  it('TC-61: allows a name of exactly 50 characters and refuses 51', () => {
    expect(MAX_NAME_LENGTH).to.eq(50);
    expect(isNameTooLong('a'.repeat(50))).to.eq(false);
    expect(isNameTooLong('a'.repeat(51))).to.eq(true);
    expect(isNameTooLong('')).to.eq(false);
  });
});
