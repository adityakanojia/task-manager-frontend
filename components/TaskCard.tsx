import React from 'react'

interface TaskCardProps {
    id: string,
    title: string,
    description?: string,
    status: string
}

function TaskCard({id, title, description, status}: TaskCardProps) {
  return (
    <div className="w-full max-w-md mx-auto bg-white rounded-md shadow p-3 flex flex-col space-y-1.5 my-2">
      <h1 className="text-base font-semibold text-center">{title}</h1>
      {description && <p className="text-xs text-center text-gray-600">{description}</p>}
      <span className="text-[10px] text-center text-gray-400">{status}</span>
      <div className="flex justify-center space-x-3 mt-2">
        <button className="text-blue-500 font-light hover:underline text-sm">Edit</button>
        <button className="text-green-500 font-light hover:underline text-sm">Done</button>
      </div>
    </div>
  )
}

export default TaskCard