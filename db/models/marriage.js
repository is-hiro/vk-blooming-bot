import { Schema, model } from 'mongoose'

const MarriageSchema = new Schema(
	{
		first_partner: { type: Schema.Types.ObjectId, ref: 'User' },
		second_partner: { type: Schema.Types.ObjectId, ref: 'User' },
	},
	{ timestamps: true }
)

const Marriage = model('Marriage', MarriageSchema)

export default Marriage
