import { useState } from 'react'
import GeneralInfo from './components/GeneralInfo.jsx' 
import CVPreview from './components/CVPreview.jsx'
import './styles/App.css'

function App() {
  const [info, setInfo] = useState({
		name: '',
		email: '',
		phone: '',
    });

  return (
    <>
      <CVPreview info={info}/>
      <GeneralInfo info={info} setInfo={setInfo} />
      <h2>Welcome to React</h2>
    </>
  )
}

export default App
