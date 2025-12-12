export default function StylishCard({ title, tag, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 w-full mx-auto">
      <h2 className="text-2xl font-bold">{title}</h2>

      <div className="mt-2 w-full bg-cyan-400 text-white text-center py-1 rounded-lg font-semibold">
        {tag}
      </div>

      <p className="mt-4 text-gray-700">{description}</p>

      <button className="mt-6 w-full border rounded-lg py-2">
        Read More
      </button>

      <button className="mt-4 w-full bg-green-600 text-white rounded-lg py-2">
        Mark as Completed
      </button>
    </div>
  );
}
