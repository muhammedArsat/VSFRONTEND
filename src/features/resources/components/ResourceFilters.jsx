export default function ResourceFilters({
  search,
  setSearch,
  type,
  setType,
  mode,
  setMode,
}) {
  return (
    <div className="bg-white border rounded-2xl p-4 mb-5 grid md:grid-cols-3 gap-3">

      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search department or floor..."
        className="border rounded-lg px-3 py-2 w-full"
      />

      <select
        value={type}
        onChange={(e) => setType(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="">All Types</option>
        <option value="ROOM">ROOM</option>
        <option value="DESK">DESK</option>
        <option value="PARKING">PARKING</option>
      </select>

      <select
        value={mode}
        onChange={(e) => setMode(e.target.value)}
        className="border rounded-lg px-3 py-2"
      >
        <option value="">All Modes</option>
        <option value="HOT_DESK">HOT_DESK</option>
        <option value="ASSIGNED">ASSIGNED</option>
      </select>

    </div>
  );
}