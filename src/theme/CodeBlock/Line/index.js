import React from "react";
import clsx from "clsx";
import styles from "./styles.module.css";

// The <br /> keeps an empty line from collapsing, including in diff languages.
// See https://github.com/facebook/docusaurus/pull/11565
function LineBreak() {
  return <br />;
}

// Replaces a line that is only a newline with an empty one, so the '\n' and the
// artificial <br /> above do not produce a duplicate line break.
// See https://github.com/facebook/docusaurus/pull/11565
function fixLineBreak(line) {
  const singleLineBreakToken = line.length === 1 && line[0].content === "\n" ? line[0] : undefined;
  if (singleLineBreakToken) {
    return [{ ...singleLineBreakToken, content: "" }];
  }
  return line;
}

export default function CodeBlockLine({ line: lineProp, classNames, showLineNumbers, getLineProps, getTokenProps }) {
  const line = fixLineBreak(lineProp);
  const lineProps = getLineProps({
    line,
    className: clsx(classNames, showLineNumbers && styles.codeLine),
  });
  const lineTokens = line.map((token, key) => <span key={key} {...getTokenProps({ token, key })} />);
  return (
    <div {...lineProps}>
      {showLineNumbers ? (
        <>
          <span className={styles.codeLineNumber} />
          <span className={styles.codeLineContent}>{lineTokens}</span>
        </>
      ) : (
        lineTokens
      )}
      <LineBreak />
    </div>
  );
}
