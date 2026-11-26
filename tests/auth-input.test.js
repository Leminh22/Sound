import test from 'node:test'
import assert from 'node:assert/strict'
import { premiumDestination, validateAuthInput } from '../src/lib/auth-input.ts'

test('Premium destinations allow only known plans and never external redirects', () => {
  assert.equal(premiumDestination('Family'), '/premium?plan=Family')
  assert.equal(premiumDestination('https://example.com'), '/premium?plan=Premium')
  assert.equal(premiumDestination('//example.com'), '/premium?plan=Premium')
  assert.equal(premiumDestination(undefined), '/premium?plan=Premium')
})

test('signup allowlists fields, validates password confirmation and terms', () => {
  const input = { email: ' listener@example.test ', fullName: 'Người nghe', password: 'example-password', confirmPassword: 'example-password', acceptedTerms: true }
  const valid = validateAuthInput(input, 'register')
  assert.ok(valid.valid)
  assert.equal(valid.data.email, 'listener@example.test')
  assert.equal(validateAuthInput({ ...input, role: 'admin' }, 'register').valid, false)
  assert.equal(validateAuthInput({ ...input, confirmPassword: 'different' }, 'register').valid, false)
  assert.equal(validateAuthInput({ ...input, acceptedTerms: false }, 'register').valid, false)
  assert.equal(validateAuthInput({ ...input, password: 'short' }, 'register').valid, false)
})

test('login handles malformed data without throwing', () => {
  for (const value of [null, [], '', 3, { email: 'not-an-email', password: '' }]) {
    assert.equal(validateAuthInput(value, 'login').valid, false)
  }
})
