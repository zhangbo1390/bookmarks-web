import { useState, useEffect } from 'react'

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000'

function App() {
  const [bookmarks, setBookmarks] = useState([])
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')

  // 页面加载时获取所有书签
  useEffect(() => {
    fetch(`${API}/bookmarks`)
      .then(res => res.json())
      .then(data => setBookmarks(data))
  }, [])

  // 添加书签
  const addBookmark = async () => {
    if (!title || !url) return
    const res = await fetch(`${API}/bookmarks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, url })
    })
    const newBookmark = await res.json()
    setBookmarks([...bookmarks, newBookmark])
    setTitle('')
    setUrl('')
  }

  // 删除书签
  const deleteBookmark = async (id) => {
    await fetch(`${API}/bookmarks/${id}`, { method: 'DELETE' })
    setBookmarks(bookmarks.filter(b => b.id !== id))
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">书签管理器</h1>

        {/* 添加书签表单 */}
        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">添加书签</h2>
          <div className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="标题"
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <input
              type="text"
              placeholder="网址（https://...）"
              value={url}
              onChange={e => setUrl(e.target.value)}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={addBookmark}
              className="bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-lg px-4 py-2 transition"
            >
              添加
            </button>
          </div>
        </div>

        {/* 书签列表 */}
        <div className="flex flex-col gap-4">
          {bookmarks.length === 0 && (
            <p className="text-gray-400 text-center">暂无书签，添加一个吧</p>
          )}
          {bookmarks.map(bookmark => (
            <div key={bookmark.id} className="bg-white rounded-xl shadow px-6 py-4 flex items-center justify-between">
              <div>
                <p className="font-semibold text-gray-800">{bookmark.title}</p>
                <a
                  href={bookmark.url}
                  target="_blank"
                  rel="noreferrer"
                  className="text-blue-500 text-sm hover:underline"
                >
                  {bookmark.url}
                </a>
                {bookmark.summary && (
                  <p className="text-gray-500 text-sm mt-1">{bookmark.summary}</p>
                )}
              </div>
              <button
                onClick={() => deleteBookmark(bookmark.id)}
                className="text-red-400 hover:text-red-600 text-sm font-medium transition"
              >
                删除
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default App
