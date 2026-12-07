import '../styles/form.css';

function Education({ education, setEducation }) {
	function updateEdu(id, updatedFields) {
		setEducation(
			education.map((edu) =>
				edu.id === id ? { ...edu, ...updatedFields } : edu,
			),
		);
	}

	function handleAdd() {
		setEducation([
			...education,
			{
				id: crypto.randomUUID(),
				school: '',
				title: '',
				date: '',
				isEditing: true,
			},
		]);
	}

	function handleDelete(id) {
		setEducation(education.filter((edu) => edu.id !== id));
	}

	return (
		<div className="form-section">
			<h2>Education</h2>
			{education.map((edu) =>
				edu.isEditing ? (
					<form
						key={edu.id}
						onSubmit={(e) => {
							e.preventDefault();
							updateEdu(edu.id, { isEditing: false });
						}}
					>
						<label>
							School Name:
							<input
								type="text"
								value={edu.school}
								onChange={(e) => updateEdu(edu.id, { school: e.target.value })}
								required
							/>
						</label>

						<label>
							Title of Study:
							<input
								type="text"
								value={edu.title}
								onChange={(e) => updateEdu(edu.id, { title: e.target.value })}
								required
							/>
						</label>

						<label>
							Date of Study:
							<input
								type="text"
								value={edu.date}
								onChange={(e) => updateEdu(edu.id, { date: e.target.value })}
								required
							/>
						</label>

						<div>
							<button type="submit">Submit</button>
							<button type="button" onClick={() => handleDelete(edu.id)}>
								Delete
							</button>
						</div>
					</form>
				) : (
					<div key={edu.id} className="submitted-card">
						<p>
							<strong>{edu.school}</strong>
						</p>
						<p>{edu.title}</p>
						<p>{edu.date}</p>
						<div>
							<button
								type="button"
								onClick={() => updateEdu(edu.id, { isEditing: true })}
							>
								Edit
							</button>
							<button type="button" onClick={() => handleDelete(edu.id)}>
								Delete
							</button>
						</div>
					</div>
				),
			)}

			<div className="button-group">
				<button type="button" onClick={handleAdd}>
				+ Add Education
			</button>
			</div>
			
		</div>
	);
}

export default Education;
