"use client";

import React, {useState} from 'react'


function SearchBar() {
  const [value, setValue] = useState("");
  return (
    <div className='flex justify-center items-centerx'>
        <input className='h-5 border-1 shadow-sm text-black mx-2 rounded-sm text-sm ml-4' type="text" value={value} onChange={(e) => setValue(e.target.value)} />
        <button className='h-5 w-20 text-sm text-center bg-black text-white rounded-sm'>Search</button>
    </div>
  )
}

export default SearchBar