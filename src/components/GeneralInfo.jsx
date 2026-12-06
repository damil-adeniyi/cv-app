import { useState } from 'react';

function GeneralInfo() {
	const [isEditing, setIsEditing] = useState(true);
	const [info, setInfo] = useState({
		name: '',
		email: '',
		phone: '',
    });
    
    function handleSubmit (e) {
        e.preventDefault()
        setIsEditing(!isEditing)
    }

    function handleIsEditing() {
        setIsEditing(!isEditing)
    }

	return (
        <>
            <div>
                {isEditing ? (<form onSubmit={handleSubmit}>
				<label>
					Name:
					<input type="text" value={info.name} onChange={(e) => setInfo({...info, name: e.target.value})}/>
                </label>
                
                <label>
					Email:
					<input type="email" value={info.email} onChange={(e) => setInfo({...info, email: e.target.value})}/>
                </label>
                
                <label>
					Phone:
					<input type="tel" value={info.phone} onChange={(e) => setInfo({...info, phone: e.target.value})}/>
                </label>
                
                    <button type="submit">Submit</button>
                </form>) : (<div>
                        <p>{info.name}</p>
                        <p>{info.email}</p>
                        <p>{info.phone}</p>
                
                        <button onClick={handleIsEditing}>Edit</button>
                </div>)}
                
                
                
            </div>
			
		</>
	);
}


export default GeneralInfo