const { sendEmail, sendSMS, sendPushNotification } = require('../src/notification');

test('sendEmail logs correctly', async () => {
  const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
  await sendEmail('user@example.com', 'Order confirmed', 'Your order #123 is confirmed.');
  expect(spy).toHaveBeenCalledWith(expect.stringContaining('user@example.com'));
  spy.mockRestore();
});

test('sendSMS logs correctly', async () => {
  const spy = jest.spyOn(console, 'log').mockImplementation(() => {});
  await sendSMS('+84901234567', 'Your OTP is 123456');
  expect(spy).toHaveBeenCalledWith(expect.stringContaining('+84901234567'));
  spy.mockRestore();
});
