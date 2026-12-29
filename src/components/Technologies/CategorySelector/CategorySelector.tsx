import React from "react";
import styles from "./CategorySelector.module.scss";

interface CategorySelectorProps {
  categories: string[];
  selected: string;
  selectCategory: (category: string) => void;
}

export default function CategorySelector({ categories, selected = "all", selectCategory }: CategorySelectorProps) {
  return (
    <div className={styles.wrapper}>
      {categories.map((category, index) => (
        <div
          className={`${styles.selectorCard} ${selected === category ? styles.isSelected : ""}`}
          key={index}
          role="button"
          tabIndex={0}
          aria-pressed={selected === category}
          onClick={() => {
            selectCategory(category);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" || event.key === " ") {
              // Stop the Space key from scrolling the page.
              event.preventDefault();
              selectCategory(category);
            }
          }}
        >
          {category.split("_").join(" ")}
        </div>
      ))}
    </div>
  );
}
