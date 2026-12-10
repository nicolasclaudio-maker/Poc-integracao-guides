import { expect, test } from '@playwright/test'

const DASHES = '-----'
const FAKE_CERT = [
  `${DASHES}BEGIN CERTIFICATE${DASHES}`,
  'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEA',
  `${DASHES}END CERTIFICATE${DASHES}`,
].join('\n')

const PK_START = ['BEGIN', 'PRIVATE', 'KEY'].join(' ')
const PK_END = ['END', 'PRIVATE', 'KEY'].join(' ')
const FAKE_KEY = [
  `${DASHES}${PK_START}${DASHES}`,
  'MIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQC',
  `${DASHES}${PK_END}${DASHES}`,
].join('\n')

test.describe('POC Guias Visuais de Integrações', () => {
  test('modal stepper, navegação por teclado, ampliar, field hint e sem submit acidental', async ({
    page,
  }) => {
    await page.goto('/dashboard/settings')

    // Abre guia pelo botão do card Inter
    await page.locator('[data-guide-trigger="inter"]').click()
    const dialog = page.getByRole('dialog')
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('Passo 1 de 6')

    // Navegação por botão e teclado
    await dialog.getByRole('button', { name: 'Próximo' }).click()
    await expect(dialog).toContainText('Passo 2 de 6')

    await page.keyboard.press('ArrowLeft')
    await expect(dialog).toContainText('Passo 1 de 6')

    // Toggle Ampliar / Reduzir
    await dialog.getByRole('button', { name: 'Ampliar modal' }).click()
    await expect(
      dialog.getByRole('button', { name: 'Reduzir modal' }),
    ).toBeVisible()

    // Navegar até o último passo e verificar troubleshooting
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('ArrowRight')
    }
    await expect(dialog).toContainText('Passo 6 de 6')
    await expect(dialog).toContainText('Problemas comuns')

    await dialog.getByRole('button', { name: 'Concluir' }).click()
    await expect(dialog).toBeHidden()

    // Garantir que nenhum botão dentro do <form> disparou submit acidental
    await expect(page.getByText('Salvo (simulado)')).toHaveCount(0)

    // Abrir via "Onde encontro?" do campo Certificado -> deve abrir direto no Passo 3
    await page
      .locator('[data-guide-field-hint="inter:inter-certificate"]')
      .click()
    await expect(dialog).toBeVisible()
    await expect(dialog).toContainText('Passo 3 de 6')
    await dialog.getByRole('button', { name: 'Fechar guia' }).click()
    await expect(dialog).toBeHidden()

    // Reabrir via "Como configurar" -> deve resetar para Passo 1
    await page.locator('[data-guide-trigger="inter"]').click()
    await expect(dialog).toContainText('Passo 1 de 6')
  })

  test('Inter PEM upload client-side e aviso de arquivo trocado', async ({
    page,
  }) => {
    await page.goto('/dashboard/settings')

    // Carregar chave privada no campo de certificado -> dispara aviso inline
    await page.getByTestId('inter-cert-file-input').setInputFiles({
      name: 'errado.key',
      mimeType: 'text/plain',
      buffer: Buffer.from(FAKE_KEY, 'utf-8'),
    })
    await expect(
      page.getByRole('tabpanel', { name: 'Cobranças' }).getByRole('alert'),
    ).toContainText('Chave Privada')

    // Substituir pelo certificado válido -> selo verde
    await page.getByTestId('inter-cert-file-input').setInputFiles({
      name: 'inter.crt',
      mimeType: 'text/plain',
      buffer: Buffer.from(FAKE_CERT, 'utf-8'),
    })
    await expect(page.getByText('Formato PEM reconhecido')).toBeVisible()

    // Carregar chave privada válida no campo certo
    await page.getByTestId('inter-key-file-input').setInputFiles({
      name: 'inter.key',
      mimeType: 'text/plain',
      buffer: Buffer.from(FAKE_KEY, 'utf-8'),
    })
    await expect(page.getByText('Formato de chave PEM reconhecido')).toBeVisible()
  })

  test('Barra de cenários alterna Flag ON/OFF e reseta formulários', async ({
    page,
  }) => {
    await page.goto('/dashboard/settings')

    await expect(page.locator('[data-guide-trigger="inter"]')).toBeVisible()
    await page.getByTestId('poc-flag-toggle').click()
    await expect(page.getByTestId('poc-flag-toggle')).toContainText('Guias: OFF')
    await expect(page.locator('[data-guide-trigger]')).toHaveCount(0)
    await expect(page.locator('[data-guide-field-hint]')).toHaveCount(0)

    await page.getByTestId('poc-flag-toggle').click()
    await expect(page.getByTestId('poc-flag-toggle')).toContainText('Guias: ON')
    await expect(page.locator('[data-guide-trigger="inter"]')).toBeVisible()

    // Preencher, expandir barra da POC e resetar
    await page.locator('#inter-client-id').fill('demo-client-123')
    await page.getByTestId('poc-bar-toggle').click()
    await page.getByTestId('poc-reset-btn').click()
    await expect(page.locator('#inter-client-id')).toHaveValue('')
  })

  test('Central de Ajuda busca por "certificado" e abre guia do Inter', async ({
    page,
  }) => {
    await page.goto('/dashboard/ajuda')

    await page
      .getByRole('searchbox', { name: 'Buscar na Central de Ajuda' })
      .fill('certificado')

    await expect(
      page.getByText('Banco Inter (Boletos e Pix com mTLS)'),
    ).toBeVisible()
    await page.locator('[data-guide-trigger="inter"]').click()
    await expect(page.getByRole('dialog')).toBeVisible()
    await expect(page.getByRole('dialog')).toContainText('Passo 1 de 6')
  })

  test('Manual público (/manual/integracoes, [slug] 200 e 404) + FAQ + Distribuição', async ({
    page,
  }) => {
    await page.goto('/manual/integracoes')
    await expect(
      page.getByRole('heading', { name: 'Manual de Integrações da Lumenimob' }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { name: 'Perguntas Frequentes (FAQ)' }),
    ).toBeVisible()

    const validRes = await page.goto('/manual/integracoes/inter')
    expect(validRes?.status()).toBe(200)
    await expect(
      page.getByRole('heading', {
        name: 'Banco Inter (Boletos e Pix com mTLS)',
      }),
    ).toBeVisible()

    const invalidRes = await page.goto('/manual/integracoes/slug-invalido')
    expect(invalidRes?.status()).toBe(404)

    await page.goto('/dashboard/distribution')
    await expect(page.locator('[data-guide-trigger="feed-xml"]')).toBeVisible()
    await expect(
      page.locator('[data-guide-trigger="meta"]').first(),
    ).toBeVisible()
  })
})
