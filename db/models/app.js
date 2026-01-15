import { Schema, model } from 'mongoose'

const AppSchema = new Schema({
	greeting: { type: String, default: '' },
})

const App = model('app', AppSchema)

export default App
