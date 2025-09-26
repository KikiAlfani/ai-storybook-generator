
export default function StoryPage({ index, text }) {
  return (
    <div className="w-full card my-4">
      <div className="flex items-center justify-between mb-3">
        <div className="badge">Halaman {index + 1}</div>
      </div>
      <p className="text-lg leading-8 text-gray-800 whitespace-pre-wrap">{text}</p>
    </div>
  )
}
