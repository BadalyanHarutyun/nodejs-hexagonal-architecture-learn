export class UserEntityEmailVerfication extends Error {
  constructor() {
    let message = 'Email must have @ in string';
    super(message);
  }
}
