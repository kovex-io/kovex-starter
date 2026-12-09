import { test } from 'node:test'
import assert from 'node:assert/strict'
import { inject } from '@kovex/core/testing'
import app from '../src/app.ts'

function bodyOf(response: { text(): string }): Record<string, string> {
  return JSON.parse(response.text()) as Record<string, string>
}

test('a valid note is created and can be read back', async () => {
  const created = await inject(app, { method: 'POST', path: '/notes', body: { title: 'first' } })
  assert.equal(created.status, 201)

  const read = await inject(app, { path: `/notes/${bodyOf(created).id}` })
  assert.equal(read.status, 200)
  assert.equal(bodyOf(read).title, 'first')
})

test('an empty title is refused before the handler runs', async () => {
  const response = await inject(app, { method: 'POST', path: '/notes', body: { title: '' } })
  assert.equal(response.status, 422)
  assert.equal(bodyOf(response).code, 'VALIDATION_FAILED')
})

test('an unknown note is a 404 with its own code', async () => {
  const response = await inject(app, { path: '/notes/missing' })
  assert.equal(response.status, 404)
  assert.equal(bodyOf(response).code, 'NOTE_NOT_FOUND')
})
