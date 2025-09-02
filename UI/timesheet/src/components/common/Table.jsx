import { classNames } from "@euroland/libs";
import React, { useState } from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";

export default function Table({
  columns,
  columnData,
  onSortingChange,
  sorting,
  setSorting,
  className,
  getDatas,
  setFilter,
  globalFilter,
  paramToRedirect // TO INDICATE WHICH PARAM ID USED FOR REDIRECTION
}) {
  /** TANSTACK COLUMN DATA'S */
  const table = useReactTable({
    data: columnData,
    columns,
    state: {
      sorting,
      globalFilter,
    },
    onGlobalFilterChange: setFilter,
    onSortingChange: setSorting,
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });
  const setData = (e) => {
    getDatas(e);
  };

  /** USED TO TRIGGER SORTING OF TABLES */
  const toggleSorting = (columnId) => {
    let applyChange = false;
    // Find the column by ID and toggle its sorting state
    const updatedSorting = sorting.map((sort) => {
      if (sort.id === columnId) {
        applyChange = true;
        return {
          id: columnId,
          desc: !sort.desc,
        };
      } else {
        return sort;
      }
    });
    if(applyChange){
      onSortingChange(columnId, updatedSorting);
    }
  };

  /** HANDLE CLICK EVENT  */
  const handleClickEvent = (id, value) => {
    if(id.toString().replace(/[0-9]_/, "").replace(/[0-9]/, "") != "edit"){ /** ALLOW REDIRECTION OTHER THAN - EDIT/ARCHIVE CELL CLICKS */
      setData(value);
    }
  }

  return (
    <div className={classNames("main-table ", className)}>
      <div className="table-container">
        <table>
          <thead>
            {table.getHeaderGroups().map((headerGroup, i) => (
              <tr key={i}>
                {headerGroup?.headers.map((header, ind) => (
                  <th
                    key={ind}
                    colSpan={header?.colSpan}
                    className={`${header?.id.toString().replace(/[0-9]_/, "")}`}
                  >
                    {header?.isPlaceholder ? null : (
                      <div
                        {...{
                          className: header?.column.getCanSort()
                            ? "cursor-pointer select-none"
                            : "",
                          onClick: () => {
                            if (header.column.getCanSort()) {
                              toggleSorting(header.id); // Pass the column ID
                            }
                          },
                        }}
                      >
                        {flexRender(
                          header?.column?.columnDef.header,
                          header?.getContext()
                        )}
                        {header?.column?.getIsSorted() === "asc" && (
                          <span className="icon-up-arrow"></span>
                        )}
                        {header?.column?.getIsSorted() === "desc" && (
                          <span className="icon-down-arrow"></span>
                        )}
                      </div>
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row, i) => (
              <tr key={i}>
                {row.getVisibleCells().map((cell, ind) => (
                  <td
                    key={ind}
                    onClick={() => { handleClickEvent(cell.id, cell.row.original[paramToRedirect]); }}
                    id={cell.row.original[paramToRedirect]}
                    className={`${cell.id
                      .toString()
                      .replace(/[0-9]_/, "")
                      .replace(/[0-9]/, "")}`}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
