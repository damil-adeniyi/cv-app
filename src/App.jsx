import { useState } from 'react'
import GeneralInfo from './components/GeneralInfo.jsx' 
import CVPreview from './components/CVPreview.jsx'
import Education from './components/Education.jsx'
import './styles/App.css'
import Experience from './components/Experience.jsx'

function App() {
  const [info, setInfo] = useState({
		name: '',
		email: '',
		phone: '',
    });

  const [education, setEducation] = useState([])
  const [experience, setExperience] = useState([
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

  
  return (
    <>
      <div className="app-container">
      <div className="editor-panel">
        <GeneralInfo info={info} setInfo={setInfo} />
        <Education education={education} setEducation={setEducation} />
        <Experience experience={experience} setExperience={setExperience} />
      </div>

      <div className="preview-panel">
        <CVPreview info={info} education={education} experience={experience} />
      </div>
    </div>

    </>
  )
}

export default App
