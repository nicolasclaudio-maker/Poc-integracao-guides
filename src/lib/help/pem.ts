export type PemKind = 'certificate' | 'private-key' | 'invalid' | 'empty'

export const MAX_PEM_FILE_BYTES = 32 * 1024

const CERT_RE =
  /-----BEGIN\s+(?:TRUSTED\s+)?CERTIFICATE-----[\s\S]+?-----END\s+(?:TRUSTED\s+)?CERTIFICATE-----/

const PRIVATE_KEY_RE =
  /-----BEGIN\s+(?:(?:RSA|EC|ENCRYPTED|DSA)\s+)?PRIVATE\s+KEY-----[\s\S]+?-----END\s+(?:(?:RSA|EC|ENCRYPTED|DSA)\s+)?PRIVATE\s+KEY-----/

export function detectPem(text: string): PemKind {
  const trimmed = text.trim()
  if (!trimmed) return 'empty'

  const hasCert = CERT_RE.test(trimmed)
  const hasKey = PRIVATE_KEY_RE.test(trimmed)

  if (hasCert && !hasKey) return 'certificate'
  if (hasKey && !hasCert) return 'private-key'
  return 'invalid'
}

export function getPemMismatchWarning(
  text: string,
  expected: 'certificate' | 'private-key',
): string | null {
  const detected = detectPem(text)
  if (detected === 'empty' || detected === expected) return null

  if (expected === 'certificate' && detected === 'private-key') {
    return 'Atenção: o conteúdo parece ser uma Chave Privada (.key), não um Certificado (.crt). Verifique se os arquivos não foram invertidos.'
  }

  if (expected === 'private-key' && detected === 'certificate') {
    return 'Atenção: o conteúdo parece ser um Certificado (.crt), não uma Chave Privada (.key). Verifique se os arquivos não foram invertidos.'
  }

  return expected === 'certificate'
    ? 'Formato PEM não reconhecido para Certificado. Confirme se o arquivo .crt contém os marcadores BEGIN/END CERTIFICATE.'
    : 'Formato PEM não reconhecido para Chave Privada. Confirme se o arquivo .key contém os marcadores BEGIN/END da chave.'
}
