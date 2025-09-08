"use client";
import React,{useState} from 'react'
import TaskCard from '@/components/TaskCard';
import type { Task } from '@/types/UserType';
import { useQuery } from '@tanstack/react-query';


function HomePageWrapperComponent() {
    const [searchValue, setSearchValue] = useState("");
    const [search, setSearch] = useState("");
    const [page,setPage] = useState<any>(1);
    const [limit,setLimit] = useState<any>(10)
    // const [tasks, setTasks] = useState<Array<Task>>([{
    //     id: "",
    //     title: "",
    //     description: "",
    //     status: "",
    // }]);
    
    const getTasks = async ({ queryKey }: { queryKey: any }) => {
    
        const [_key, { search, page }] = queryKey;
        const url = new URL("http://localhost:4000/api/tasks");
        
        url.searchParams.append("page", String(page));
        url.searchParams.append("limit", String(limit));
        
        if (search) {
            url.searchParams.append("search", search);
        }

        const response = await fetch(url.toString(), {
            method: 'GET',
            credentials: 'include'
        });
        if (!response.ok) throw new Error("Can't get tasks, sorry...");
        return response.json();
    
    } 
    
    const {data, error, isPending} = useQuery({
        queryKey: ['tasks', { search, page}],
        queryFn: getTasks
    })

    if (isPending) return <div>Loading...</div>;
    if (error instanceof Error) return <div>Error: {error.message}</div>;

    const tasks: Task[] = data?.tasks || [];
    const totalPages : number = data?.pages || 1;


  return (
    <div className='h-full w-full py-10'>
       
       <div className="flex justify-center items-center">
        <input
          className="h-8 border shadow-sm text-black mx-2 rounded-sm text-sm ml-4"
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Search tasks..."
        />
        <button
          className="h-8 w-20 text-sm text-center bg-black text-white rounded-sm"
          onClick={() => {
            setPage(1);
            setSearch(searchValue.trim());
          }}
        >
          Search
        </button>
      </div>
        
        <div className="mt-5">
        <ul className="py-4 space-y-4">
          {tasks.length === 0 && <p>No tasks found.</p>}
          {tasks.map((task) => (
            <li key={task._id}>
                <TaskCard
                    id={task._id}
                    title={task.title}
                    description={task.description}
                    status={task.status}
                    />
                    </li>
                ))}
            </ul>
        </div>
        
        <div className="flex justify-center space-x-4 mt-6">
          <button
            disabled={page === 1}
            onClick={() => setPage((p: any) => Math.max(p - 1, 1))}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Prev
          </button>
          <span className="text-sm pt-1">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage((p: any) => Math.min(p + 1, totalPages))}
            className="px-3 py-1 bg-gray-200 rounded disabled:opacity-50"
          >
            Next
          </button>
        </div>
    </div>
  )
}

export default HomePageWrapperComponent