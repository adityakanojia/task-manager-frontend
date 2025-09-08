"use client";

import React, {useState} from 'react'

function searchBar() {
    const [value, setValue] = useState("");
  return (
    <div>
        <input type="text" value={value} onChange={() => setValue(value)} />
    </div>
  )
}

export default searchBar