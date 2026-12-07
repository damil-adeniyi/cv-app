import { useState } from 'react'
import GeneralInfo from './components/GeneralInfo.jsx' 
import CVPreview from './components/CVPreview.jsx'
import Education from './components/Education.jsx'
import './styles/App.css'

function App() {
  const [info, setInfo] = useState({
		name: '',
		email: '',
		phone: '',
    });

  const [education, setEducation] = useState([])
  
  return (
    <>
      <GeneralInfo info={info} setInfo={setInfo} />
      <CVPreview info={info} education={education}/>
      <Education education={education} setEducation={setEducation} />
      <h2>Welcome to React</h2>
    </>
  )
}

export default App
