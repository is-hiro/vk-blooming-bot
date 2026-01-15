import { Schema, model } from 'mongoose'

const UserSchema = new Schema(
	{
		id: { type: Number, required: true },
		screen_name: { type: String, required: true },
		first_name: { type: String, required: true },
		nickname: { type: String, default: '' },
		last_name: { type: String, required: true },
		is_banned: { type: Boolean, default: false },
		warns: { type: Number, default: 0, max: 3 },
	},
	{ timestamps: true }
)

const User = model('User', UserSchema)

export default User
