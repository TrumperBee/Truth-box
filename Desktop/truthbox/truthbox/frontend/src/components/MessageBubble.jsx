// frontend/src/components/MessageBubble.jsx
export default function MessageBubble({ text, createdAt }) {
  const formattedDate = new Date(createdAt).toLocaleString();

  return (
    <div className="w-full flex justify-start">
      <div className="bg-gray-100 text-gray-800 px-4 py-3 rounded-2xl shadow-sm max-w-md">
        <p className="text-base">{text}</p>
        <span className="text-xs text-gray-500 block mt-1">{formattedDate}</span>
      </div>
    </div>
  );
}
