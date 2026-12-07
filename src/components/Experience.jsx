import '../styles/form.css';

function Experience({ experience, setExperience }) {
	function updateExp(id, updatedFields) {
		setExperience(
			experience.map((exp) =>
				exp.id === id ? { ...exp, ...updatedFields } : exp,
			),
		);
	}

	function handleAdd() {
		setExperience([
			...experience,
			{
				id: crypto.randomUUID(),
				company: '',
				position: '',
				responsibilities: '',
				from: '',
				until: '',
				isEditing: true,
			},
		]);
	}

	function handleDelete(id) {
		setExperience(experience.filter((exp) => exp.id !== id));
	}

	return (
		<div className="form-section">
			<h2>Experience</h2>
			{experience.map((exp) =>
				exp.isEditing ? (
					<form
						key={exp.id}
						onSubmit={(e) => {
							e.preventDefault();
							updateExp(exp.id, { isEditing: false });
						}}
					>
						<label>
							Company Name:
							<input
								type="text"
								value={exp.company}
								onChange={(e) => updateExp(exp.id, { company: e.target.value })}
								required
							/>
						</label>

						<label>
							Position:
							<input
								type="text"
								value={exp.position}
								onChange={(e) =>
									updateExp(exp.id, { position: e.target.value })
								}
								required
							/>
						</label>

						<label>
							Responsibilities:
							<textarea
								value={exp.responsibilities}
								onChange={(e) =>
									updateExp(exp.id, { responsibilities: e.target.value })
								}
							/>
						</label>

						<label>
							From:
							<input
								type="text"
								value={exp.from}
								onChange={(e) => updateExp(exp.id, { from: e.target.value })}
								required
							/>
						</label>

						<label>
							Until:
							<input
								type="text"
								value={exp.until}
								onChange={(e) => updateExp(exp.id, { until: e.target.value })}
							/>
						</label>

						<div>
							<button type="submit">Submit</button>
							<button type="button" onClick={() => handleDelete(exp.id)}>
								Delete
							</button>
						</div>
					</form>
				) : (
					<div key={exp.id} className="submitted-card">
						<p>
							<strong>{exp.company}</strong>
						</p>
						<p>{exp.position}</p>
						<p>{exp.responsibilities}</p>
						<p>
							{exp.from} - {exp.until}
						</p>
						<div className="button-group">
							<button
								type="button"
								onClick={() => updateExp(exp.id, { isEditing: true })}
							>
								Edit
							</button>
							<button type="button" onClick={() => handleDelete(exp.id)}>
								Delete
							</button>
						</div>
					</div>
				),
			)}

			<div className="button-group">
				<button type="button" onClick={handleAdd}>
					+ Add Experience
				</button>
			</div>
		</div>
	);
}

export default Experience;
