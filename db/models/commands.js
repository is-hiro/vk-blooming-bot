import { Schema, model } from 'mongoose'

const CommandSchema = new Schema(
	{
		first_partner: { type: Schema.Types.ObjectId, ref: 'User' },
	},
	{ timestamps: true }
)

const Marriage = model('Command', CommandSchema)

export default Command
