import React from 'react'
import { Studentarr } from './Studentdata'
import { useContext } from 'react'

const Favstudent = () => {

  const {
    favstudents,
    removefav
  } = useContext(Studentarr);

  return (

    <div className="p-6">

      <h2 className="text-2xl font-bold mb-6">
        Favourite Students
      </h2>

      <div className="space-y-4">

        {favstudents.length === 0 ? (

          <p className="text-gray-500">
            No favourite students added yet.
          </p>

        ) : (

          favstudents.map((student, index) => (

            <div
              key={student.id}
              className="flex items-center gap-10"
            >

              <p className="text-lg w-36">
                {index + 1}. {student.name}
              </p>

              <button
                onClick={() => removefav(student.id)}
                className="bg-red-600 text-white px-6 py-2 rounded-full hover:bg-red-700 transition"
              >
                Remove
              </button>

            </div>

          ))

        )}

      </div>

    </div>
  )
}

export default Favstudent