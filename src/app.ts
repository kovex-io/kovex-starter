import { Kovex, HttpStatus, route, t, type ErrorEntry } from '@kovex/core'
import { ContentNegotiation } from '@kovex/core/content-negotiation'
import { Docs } from '@kovex/core/docs'
import { Health } from '@kovex/core/health'
import { Validation } from '@kovex/core/validation'

class NoteNotFound extends Error {}

const noteNotFound: ErrorEntry = {
  status: HttpStatus.NotFound,
  when: NoteNotFound,
  code: 'NOTE_NOT_FOUND'
}

const Note = t.Object({ id: t.String(), title: t.String() })
const CreateNote = t.Object({ title: t.String({ minLength: 1, maxLength: 120 }) })
const NoteId = t.Object({ id: t.String({ minLength: 1, maxLength: 40 }) })

const notes = new Map<string, { id: string; title: string }>()

const app = new Kovex()
app.install(ContentNegotiation)
app.install(Validation)
app.install(Health)
app.install(Docs, { info: { title: 'Notes API', version: '1.0.0' } })

app.post('/notes', route({ body: CreateNote, summary: 'Create a note' }), (ctx) => {
  const note = { id: String(notes.size + 1), title: ctx.body.title }
  notes.set(note.id, note)
  return ctx.reply(HttpStatus.Created, note)
})

app.get('/notes/:id', route({ params: NoteId, summary: 'Get a note by id', errors: [noteNotFound] }), (ctx) => {
  const note = notes.get(ctx.params.id)
  if (note === undefined) throw new NoteNotFound(`note ${ctx.params.id} not found`)
  return note
})

export default app
