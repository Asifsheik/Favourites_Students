import { createContext, useState } from 'react'

const Studentarr = createContext()

const Studentdata = ({ children }) => {

  const [students] = useState([
        { id: 1, name: "Asif" },
        { id: 2, name: "Shaik" },
        { id: 3, name: "Deepak" },
    ]);

    const [favstudents, setfavstudents] = useState([]);

    const addfav = (student) => {
        setfavstudents([...favstudents, student]);

    };
 
    const removefav = (id) => {
        setfavstudents(
            favstudents.filter((student) => student.id !== id)
        );
    };

  return <Studentarr.Provider value={{
                students,
                favstudents,
                addfav,
                removefav
            }}>{children}</Studentarr.Provider>
}

export default Studentdata
export { Studentarr }