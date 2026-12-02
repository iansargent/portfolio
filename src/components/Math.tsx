import katex from 'katex';

type MathProps = {
  children: string;
  block?: boolean;
};

function Math({ children, block = false }: MathProps) {
  const html = katex.renderToString(children, {
    throwOnError: false,
    displayMode: block,
  });

  return (
    <span
      className={block ? 'article-math article-math-block' : 'article-math'}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

export default Math;
