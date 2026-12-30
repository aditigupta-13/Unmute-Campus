
function Card({ title, description, image, action, onAction }) {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      {image && (
        <img
          src={image}
          alt={title}
          className="h-44 w-full object-cover"
        />
      )}

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold text-gray-900">
          {title}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-6 text-gray-600">
          {description}
        </p>

        {action && (
          <button
            type="button"
            onClick={onAction}
            className="mt-5 self-start rounded-lg bg-purple-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-700"
          >
            {action} →
          </button>
        )}
      </div>
    </div>
  );
}

export default Card;
