import GlassCard from './GlassCard';

const DataTable = ({ title, columns, data, delay = 0 }) => {
  return (
    <GlassCard delay={delay} className="flex flex-col">
      <div className="p-6 border-b border-white/[0.05] flex justify-between items-center">
        <h3 className="text-lg font-display font-semibold text-white">{title}</h3>
        <button className="text-sm text-primary-light hover:text-white transition-colors">View All</button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-surfaceLight/30 border-b border-white/[0.05]">
              {columns.map((col, index) => (
                <th key={index} className="px-6 py-4 text-[11px] font-semibold text-textMuted uppercase tracking-widest">
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.02]">
            {data.map((row, rowIndex) => (
              <tr key={rowIndex} className="hover:bg-white/[0.03] transition-colors duration-200 group">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="px-6 py-4 whitespace-nowrap text-sm text-textMuted group-hover:text-white transition-colors duration-200">
                    {col.cell ? col.cell(row) : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassCard>
  );
};

export default DataTable;
