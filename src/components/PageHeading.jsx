export default function PageHeading({ image, children }) {
  return (
    <header className="page-heading">
      <img src={'/asset/' + image + '.webp'} alt="" />
      <h1>{children}</h1>
    </header>
  );
}
