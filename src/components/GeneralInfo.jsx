import { useState } from 'react';
import '../styles/form.css';

function GeneralInfo({ info, setInfo }) {
	const [isEditing, setIsEditing] = useState(true);

	function handleSubmit(e) {
		e.preventDefault();
		setIsEditing(!isEditing);
	}

	function handleIsEditing() {
		setIsEditing(!isEditing);
	}

	return (
		<div className="form-section">
			{isEditing ? (
				<form onSubmit={handleSubmit}>
					<label>
						Name:
						<input
							type="text"
							value={info.name}
							onChange={(e) => setInfo({ ...info, name: e.target.value })}
						/>
					</label>

					<label>
						Email:
						<input
							type="email"
							value={info.email}
							onChange={(e) => setInfo({ ...info, email: e.target.value })}
						/>
					</label>

					<label>
						Phone:
						<input
							type="tel"
							value={info.phone}
							onChange={(e) => setInfo({ ...info, phone: e.target.value })}
						/>
					</label>

					<button type="submit">Submit</button>
				</form>
			) : (
				<div className="submitted-card">
					<p>{info.name}</p>
					<p>{info.email}</p>
					<p>{info.phone}</p>

					<div className="button-group">
						<button onClick={handleIsEditing}>Edit</button>
					</div>
				</div>
			)}
		</div>
	);
}

export default GeneralInfo;
