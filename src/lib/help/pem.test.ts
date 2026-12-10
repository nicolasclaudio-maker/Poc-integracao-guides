import assert from 'node:assert/strict'
import test from 'node:test'
import {
  MAX_PEM_FILE_BYTES,
  detectPem,
  getPemMismatchWarning,
} from './pem'

const DASHES = '-----'
const CERT_SAMPLE = [
  `${DASHES}BEGIN CERTIFICATE${DASHES}`,
  'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA',
  `${DASHES}END CERTIFICATE${DASHES}`,
].join('\n')

const KEY_HEADER = ['BEGIN', 'PRIVATE', 'KEY'].join(' ')
const KEY_FOOTER = ['END', 'PRIVATE', 'KEY'].join(' ')
const KEY_SAMPLE = [
  `${DASHES}${KEY_HEADER}${DASHES}`,
  'MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC',
  `${DASHES}${KEY_FOOTER}${DASHES}`,
].join('\n')

const RSA_KEY_HEADER = ['BEGIN', 'RSA', 'PRIVATE', 'KEY'].join(' ')
const RSA_KEY_FOOTER = ['END', 'RSA', 'PRIVATE', 'KEY'].join(' ')
const RSA_KEY_SAMPLE = [
  `${DASHES}${RSA_KEY_HEADER}${DASHES}`,
  'MIIEowIBAAKCAQEA1234567890',
  `${DASHES}${RSA_KEY_FOOTER}${DASHES}`,
].join('\n')

test('detectPem classifies empty, certificate, private-key, and invalid inputs', () => {
  assert.equal(detectPem(''), 'empty')
  assert.equal(detectPem('   \n  '), 'empty')
  assert.equal(detectPem(CERT_SAMPLE), 'certificate')
  assert.equal(detectPem(KEY_SAMPLE), 'private-key')
  assert.equal(detectPem(RSA_KEY_SAMPLE), 'private-key')
  assert.equal(detectPem('texto aleatorio sem marcadores'), 'invalid')
  assert.equal(detectPem(`${CERT_SAMPLE}\n${KEY_SAMPLE}`), 'invalid')
})

test('getPemMismatchWarning returns null when matching or empty and warns when swapped', () => {
  assert.equal(getPemMismatchWarning('', 'certificate'), null)
  assert.equal(getPemMismatchWarning(CERT_SAMPLE, 'certificate'), null)
  assert.equal(getPemMismatchWarning(KEY_SAMPLE, 'private-key'), null)

  const keyInCert = getPemMismatchWarning(KEY_SAMPLE, 'certificate')
  assert.ok(keyInCert && keyInCert.includes('Chave Privada'))

  const certInKey = getPemMismatchWarning(CERT_SAMPLE, 'private-key')
  assert.ok(certInKey && certInKey.includes('Certificado'))

  const garbage = getPemMismatchWarning('abc123', 'certificate')
  assert.ok(garbage && garbage.includes('não reconhecido'))
})

test('MAX_PEM_FILE_BYTES is 32 KB', () => {
  assert.equal(MAX_PEM_FILE_BYTES, 32768)
})
