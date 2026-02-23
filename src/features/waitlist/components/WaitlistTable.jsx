export default function WaitlistTable({ entries }) {
  if (!entries.length) {
    return (
      <p className="text-gray-500">
        You are not in any waitlist.
      </p>
    );
  }

  return (
    <div className="bg-white border rounded-2xl overflow-hidden">

      <table className="w-full text-sm">

        <thead className="bg-gray-50 text-left">
          <tr>
            <th className="p-3">Resource</th>
            <th className="p-3">Start (IST)</th>
            <th className="p-3">End (IST)</th>
            <th className="p-3">Joined</th>
          </tr>
        </thead>

        <tbody>
          {entries.map((entry) => (
            <tr
              key={entry.id}
              className="border-t hover:bg-gray-50"
            >
              <td className="p-3">
                #{entry.resource.id}
              </td>

              <td className="p-3">
                {new Date(
                  entry.startUtc
                ).toLocaleString("en-IN")}
              </td>

              <td className="p-3">
                {new Date(
                  entry.endUtc
                ).toLocaleString("en-IN")}
              </td>

              <td className="p-3">
                {new Date(
                  entry.createdAtUtc
                ).toLocaleString("en-IN")}
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}