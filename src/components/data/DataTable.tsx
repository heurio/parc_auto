// // import React from 'react';

// // interface Column {
// //   header: string;
// //   accessor: string;
// //   render?: (row: any) => React.ReactNode; // facultatif, pour custom cell
// // }
// // interface DataTableProps {
// //   columns: Column[];
// //   data: any[];
// // }

// // const DataTable: React.FC<DataTableProps> = ({ columns, data }) => {
// //   return (
// //     <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
// //       <div className="overflow-x-auto">
// //         <table className="w-full">
// //           <thead className="bg-gray-50">
// //             <tr>
// //               {columns.map((col) => (
// //                 <th
// //                   key={col.accessor}
// //                   className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
// //                 >
// //                   {col.header}
// //                 </th>
// //               ))}
// //               {/* <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
// //                 Actions
// //               </th> */}
// //             </tr>
// //           </thead>
// //           <tbody className="bg-white divide-y divide-gray-200">
// //             {data.map((row, index) => (
// //               <tr
// //                 key={row.id ?? `vehicule-${index}`} // <-- clé unique même sans id
// //                 className="hover:bg-gray-50 transition-colors"
// //               >
// //                 {columns.map((col) => (
// //                   <td
// //                     key={col.accessor}
// //                     className="px-6 py-4 whitespace-nowrap text-sm text-gray-600"
// //                   >
// //                     {col.render ? col.render(row) : row[col.accessor]}
// //                   </td>
// //                 ))}
// //               </tr>
// //             ))}
// //           </tbody>
// //         </table>
// //       </div>
// //     </div>
// //   );
// // };

// // export default DataTable;
// import React from 'react';

// interface Column<T> {
//   header: string;
//   accessor?: keyof T; // facultatif si tu utilises render pour les colonnes personnalisées
//   render?: (row: T) => React.ReactNode;
// }

// interface DataTableProps<T> {
//   columns: Column<T>[];
//   data: T[];
// }

// const DataTable = <T extends { id?: number }>({ columns, data }: DataTableProps<T>) => {
//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50">
//             <tr>
//               {columns.map((col) => (
//                 <th
//                   key={col.accessor?.toString()}
//                   className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                 >
//                   {col.header}
//                 </th>
//               ))}
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {data.map((row, index) => (
//               <tr
//                 key={row.id ?? `row-${index}`}
//                 className="hover:bg-gray-50 transition-colors"
//               >
//                 {columns.map((col) => (
//                   <td
//                     key={col.accessor?.toString() || index}
//                     className="px-6 py-4 whitespace-nowrap text-sm text-gray-600"
//                   >
//                     {col.render
//                       ? col.render(row)
//                       : col.accessor
//                         ? (row[col.accessor] as React.ReactNode ?? "")
//                         : null}
//                   </td>
//                 ))}
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default DataTable;
import React from 'react';

export interface Column<T> {
  header: string;
  accessor?: keyof T; // facultatif si render est utilisé
  render?: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
}

const DataTable = <T extends { id?: number }>({ columns, data }: DataTableProps<T>) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col, index) => (
                <th
                  key={col.accessor?.toString() || index}
                  className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {data.map((row, rowIndex) => (
              <tr
                key={row.id ?? `row-${rowIndex}`}
                className="hover:bg-gray-50 transition-colors"
              >
                {columns.map((col, colIndex) => (
                  <td
                    key={col.accessor?.toString() || colIndex}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-600"
                  >
                    {col.render
                      ? col.render(row)
                      : col.accessor
                        ? (row[col.accessor] as React.ReactNode ?? "")
                        : null}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DataTable;
