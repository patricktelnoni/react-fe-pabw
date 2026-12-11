import { useState, useEffect } from 'react'
import { getPosts } from './api'

// api-table.jsx example component that fetches data from an API and displays it in a table
const ApiTable = () => {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            try {
                const posts = await getPosts()
                setData(posts)
            } catch (err) {
                console.error('Error fetching data:', err)
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }
        fetchData()
    }, [])

    if (loading) return <p>Loading...</p>
    if (error) return <p>Gagal memuat data: {error}</p>

    return (
        <div>
            <h1>Daftar Post</h1>
            {data.length === 0 ? (
                <p>Belum ada post.</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Title</th>
                            <th>Body</th>
                        </tr>
                    </thead>
                    <tbody>
                        {data.map((post) => (
                            <tr key={post.id}>
                                <td>{post.id}</td>
                                <td>{post.title}</td>
                                <td>{post.body}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default ApiTable
