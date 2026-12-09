/** Render the generated body of a Professional theme HTML file on a React route. */
export default function ThemeBody({ body }: { body: string }) {
  return <div className="professional" dangerouslySetInnerHTML={{ __html: body }} />;
}
