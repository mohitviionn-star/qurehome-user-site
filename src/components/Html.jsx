// Renders CMS rich/HTML content (admin-controlled, trusted) into a chosen tag.
export default function Html({ as: Tag = "span", value = "", ...rest }) {
  return <Tag {...rest} dangerouslySetInnerHTML={{ __html: value }} />;
}
