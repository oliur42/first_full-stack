'use client'
import React, { useEffect, useState } from 'react'

function Header() {
    const [todo, setTodo] = useState([])
    const [inputData, setInputData] = useState({
        name: "",
        department: "",
        subject: "",
        session: "",
        course_code: ""
    })
    const [editId, setEditId] = useState(null)

    // Fetch all todos
    const fetchData = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/v1/table/')
            const resData = await res.json()
            setTodo(resData)
        } catch (error) {
            console.error('Fetch Error:', error)
        }
    }

    // Add new data
    const postData = async () => {
        try {
            const res = await fetch('http://localhost:3001/api/v1/table/', {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(inputData)
            })
            if (res.ok) {
                await fetchData()
                clearForm()
            }
        } catch (error) {
            console.error('Post Error:', error)
        }
    }

    // Update existing data
    const updateData = async () => {
        try {
            const res = await fetch(`http://localhost:3001/api/v1/table/${editId}`, {
                method: "PUT", // or PATCH
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(inputData)
            })
            if (res.ok) {
                await fetchData()
                clearForm()
            }
        } catch (error) {
            console.error('Update Error:', error)
        }
    }

    // Delete data
    const deleteData = async (id) => {
        try {
            const res = await fetch(`http://localhost:3001/api/v1/table/${id}`, {
                method: "DELETE"
            })
            if (res.ok) {
                await fetchData()
            }
        } catch (error) {
            console.error('Delete Error:', error)
        }
    }

    // Edit button click handler
    const handleEdit = (item) => {
        setInputData({
            name: item.name,
            department: item.department,
            subject: item.subject,
            session: item.session,
            course_code: item.course_code
        })
        setEditId(item._id)
    }

    // Clear form and edit state
    const clearForm = () => {
        setInputData({
            name: "",
            department: "",
            subject: "",
            session: 0,
            course_code: 0
        })
        setEditId(null)
    }

    useEffect(() => {
        fetchData()
    }, [])

    return (
        <div className='bg-red-700 min-h-screen'>
            <div className='w-full max-w-[1250px] mx-auto p-10'>
                <h1 className='text-white text-2xl font-bold py-4'>Hello, welcome to my Todo App</h1>

                {/* Form */}
                <div className='flex flex-col gap-3 mb-8 bg-white p-6 rounded-lg shadow-lg'>
                    <input
                        type="text"
                        placeholder='Add Name'
                        value={inputData.name}
                        onChange={(e) => setInputData({ ...inputData, name: e.target.value })}
                        className='inputStyle'
                    />
                    <input
                        type="text"
                        placeholder='Add Department'
                        value={inputData.department}
                        onChange={(e) => setInputData({ ...inputData, department: e.target.value })}
                        className='inputStyle'
                    />
                    <input
                        type="text"
                        placeholder='Add Subject'
                        value={inputData.subject}
                        onChange={(e) => setInputData({ ...inputData, subject: e.target.value })}
                        className='inputStyle'
                    />
                    <input
                        type="text"
                        placeholder='Add Session'
                        value={inputData.session}
                        onChange={(e) => setInputData({ ...inputData, session: Number(e.target.value) })}
                        className='inputStyle'
                    />
                    <input
                        type="text"
                        placeholder='Add Course Code'
                        value={inputData.course_code}
                        onChange={(e) => setInputData({ ...inputData, course_code: Number(e.target.value) })}
                        className='inputStyle'
                    />
                    {
                        editId ? (
                            <div className="flex gap-2">
                                <button onClick={updateData} className='bg-yellow-600 hover:bg-yellow-700 text-white py-2 px-4 rounded'>UPDATE</button>
                                <button onClick={clearForm} className='bg-gray-600 hover:bg-gray-700 text-white py-2 px-4 rounded'>CANCEL</button>
                            </div>
                        ) : (
                            <button onClick={postData} className='bg-green-700 hover:bg-green-800 text-white py-2 rounded'>
                                ADD
                            </button>
                        )
                    }
                </div>

                {/* Display List */}
                <div className='flex flex-col gap-4'>
                    {
                        todo?.map((item) => (
                            <div className='bg-white p-4 rounded shadow flex justify-between items-center' key={item._id}>
                                <div>
                                    <p><strong>Name:</strong> {item.name}</p>
                                    <p><strong>Department:</strong> {item.department}</p>
                                    <p><strong>Subject:</strong> {item.subject}</p>
                                    <p><strong>Session:</strong> {item.session}</p>
                                    <p><strong>Course Code:</strong> {item.course_code}</p>
                                </div>
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => handleEdit(item)}
                                        className='bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded'
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => deleteData(item._id)}
                                        className='bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded'
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>

            <style jsx>{`
                .inputStyle {
                    padding: 10px;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    outline: none;
                    width: 100%;
                    max-width: 400px;
                }
            `}</style>
        </div>
    )
}

export default Header
