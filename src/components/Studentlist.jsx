import { useContext } from 'react'
import { Studentarr } from './Studentdata'

const Studentlist = () => {
  const {
    students,
    favstudents,
    addfav
  } = useContext(Studentarr)

  return (
    <div className="p-6">

      <h2 className="text-2xl font-bold mb-6 ">
        List of Students
      </h2>

      <div className="space-y-4">

        {students.map((student, index) => {

          const favourite = favstudents.filter((fav) => fav.id === student.id).length > 0;
          
          return (
            <div
              key={student.id}
              className="flex items-center gap-10"
            >

              <p className="text-lg w-36">
                {index + 1}. {student.name}
              </p>

              <button
                onClick={() => addfav(student)}
                disabled={favourite}
                className={`text-black px-4 py-2 rounded-full transition ${favourite
                  ? "bg-amber-100 cursor-not-allowed"
                  : "bg-amber-300 hover:bg-amber-900 cursor-pointer"
                  }`}
              >
                {favourite ? "Added to Favourite" : "Add to Favourite"}
              </button>

            </div>
          );
        })}

      </div>
    </div>
  );
}

export default Studentlist