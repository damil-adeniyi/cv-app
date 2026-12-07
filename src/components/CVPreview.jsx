function CVPreview({ info, education }) {
	return (
		<div>
			<header>
				<p>{info.name}</p>
				<p>{info.email}</p>
				<p>{info.phone}</p>
			</header>

			<section>
				<h2>Education</h2>
				{education.map((edu) => (
					<div key={edu.id}>
						<p>
							<strong>{edu.school}</strong>
						</p>
						<p>{edu.title}</p>
						<p>{edu.date}</p>
					</div>
				))}
			</section>
		</div>
	);
}

export default CVPreview;
