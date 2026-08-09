export default function DashboardCard({
  title,
  value,
  icon,
  color,
}) {
  return (
    <div
      className="bg-white rounded-2xl border
      border-gray-200 p-6 shadow-sm hover:shadow-md transition"
    >
      <div className="flex justify-between items-start">

        <div>

          <p className="uppercase text-xs tracking-wider text-gray-500 font-semibold">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-5 text-gray-800">
            {value}
          </h2>

        </div>

        <div
          className={`h-12 w-12 rounded-xl flex items-center justify-center ${color}`}
        >
          {icon}
        </div>

      </div>
    </div>
  );
}