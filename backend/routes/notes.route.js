import { Router } from 'express';

const notesRoute = Router()


notesRoute.post('/create-note', {})

notesRoute.get('/get-notes', {})

notesRoute.get('/get-note/:id', {})

notesRoute.put('/update-note/:id', {})

notesRoute.delete('/delete-note/:id', {})
