export default function DeskAssignmentTable({
  assignments,
  onRemove,
}) {
  if (!assignments.length) {
    return (
      <p className="text-gray-500">
        No desk assignments yet.
      </p>
    );
  }

  return (
    <div className="bg-white border rounded-2xl overflow-hidden">

      <table className="w-full text-sm">

        <thead className="bg-gray-50">
          <tr>
            <th className="p-3 text-left">Desk</th>
            <th className="p-3 text-left">User</th>
            <th className="p-3 text-left">Start</th>
            <th className="p-3 text-left">End</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>

        <tbody>
          {assignments.map((a) => (
            <tr
              key={a.id}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-3">
                Desk #{a.resource?.id}
              </td>

              <td className="p-3">
                {a.user?.name}
              </td>

              <td className="p-3">
                {new Date(
                  a.startUtc
                ).toLocaleString("en-IN")}
              </td>

              <td className="p-3">
                {a.endUtc
                  ? new Date(
                      a.endUtc
                    ).toLocaleString("en-IN")
                  : "Indefinite"}
              </td>

              <td className="p-3">
                <button
                  onClick={() => onRemove(a.id)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Unassign
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

    </div>
  );
}