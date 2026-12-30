import React from "react";
import { render, fireEvent, screen, within } from "@testing-library/react";
import CustomTable from "./CustomTable";
import styles from "./CustomTable.module.scss";

interface SampleDataType {
  name: string;
  age: number;
}

interface ColumnData {
  title: string;
  dataIndex: keyof SampleDataType;
  render?: (value: SampleDataType[keyof SampleDataType], row: SampleDataType) => React.ReactNode;
}

const sampleColumns: ColumnData[] = [
  { title: "Name", dataIndex: "name" },
  { title: "Age", dataIndex: "age" },
];

const dataSource: SampleDataType[] = [
  { name: "John", age: 30 },
  { name: "Jane", age: 25 },
  { name: "Doe", age: 35 },
];

function renderTable({
  columns = sampleColumns,
  loading = false,
  className,
}: { columns?: ColumnData[]; loading?: boolean; className?: string } = {}) {
  return render(
    <CustomTable<SampleDataType>
      columns={columns}
      dataSource={dataSource}
      loading={loading}
      pagination={{ pageSize: 2 }}
      className={className}
    />
  );
}

// The cell text of each body row, in order.
function bodyRows() {
  const [, body] = screen.getAllByRole("rowgroup");
  return within(body)
    .getAllByRole("row")
    .map((row) =>
      within(row)
        .getAllByRole("cell")
        .map((cell) => cell.textContent)
    );
}

const previousPageButton = () => screen.getByRole("button", { name: "<" });
const nextPageButton = () => screen.getByRole("button", { name: ">" });
const pageButton = (page: number) => screen.getByRole("button", { name: String(page) });

describe("CustomTable", () => {
  it("renders a header cell for each column", () => {
    renderTable();

    expect(screen.getAllByRole("columnheader").map((header) => header.textContent)).toEqual(["Name", "Age"]);
  });

  it("shows only the rows of the first page", () => {
    renderTable();

    expect(bodyRows()).toEqual([
      ["John", "30"],
      ["Jane", "25"],
    ]);
  });

  it("applies the class name to the table", () => {
    renderTable({ className: "deprecated-packs" });

    expect(screen.getByRole("table")).toHaveClass("deprecated-packs");
  });

  it("renders a cell through the column's render function, with the cell value and its row", () => {
    renderTable({
      columns: [
        { title: "Name", dataIndex: "name", render: (value, row) => `${value} (${row.age})` },
        sampleColumns[1],
      ],
    });

    expect(bodyRows()).toEqual([
      ["John (30)", "30"],
      ["Jane (25)", "25"],
    ]);
  });

  it("moves to the next page and back again", () => {
    renderTable();

    fireEvent.click(nextPageButton());
    expect(bodyRows()).toEqual([["Doe", "35"]]);

    fireEvent.click(previousPageButton());
    expect(bodyRows()).toEqual([
      ["John", "30"],
      ["Jane", "25"],
    ]);
  });

  it("disables the previous-page button on the first page and the next-page button on the last page", () => {
    renderTable();

    expect(previousPageButton()).toBeDisabled();
    expect(nextPageButton()).toBeEnabled();

    fireEvent.click(nextPageButton());

    expect(previousPageButton()).toBeEnabled();
    expect(nextPageButton()).toBeDisabled();
  });

  it("offers a button for each page and marks the current one", () => {
    renderTable();

    expect(pageButton(1)).toHaveClass(styles.activePage);
    expect(pageButton(2)).not.toHaveClass(styles.activePage);
    expect(screen.queryByRole("button", { name: "3" })).not.toBeInTheDocument();

    fireEvent.click(pageButton(2));

    expect(bodyRows()).toEqual([["Doe", "35"]]);
    expect(pageButton(2)).toHaveClass(styles.activePage);
    expect(pageButton(1)).not.toHaveClass(styles.activePage);
  });

  it("shows a loader instead of the table while loading", () => {
    renderTable({ loading: true });

    // The loader has no role or text, so find it by the class that draws it.
    const loader = screen.getByText((_content, element) => element?.classList.contains(styles.loader) ?? false);
    expect(loader).toBeInTheDocument();
    expect(screen.queryByRole("table")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });
});
