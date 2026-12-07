import '../styles/CVPreview.css';

function CVPreview({ info, education, experience }) {
	return (
		<div className="cv-document">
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
            
            <section>
				<h2>Experience</h2>
				{experience.map((exp) => (
					<div key={exp.id}>
						<p>
							<strong>{exp.company}</strong>
						</p>
                        <p>{exp.position}</p>
                        <p>{exp.responsibilities}</p>
						<p>{exp.from} - {exp.until}</p>
					</div>
				))}
			</section>
		</div>
	);
}

export default CVPreview;
