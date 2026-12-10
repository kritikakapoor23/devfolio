export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">© {year} Kritika Kapoor · AI / Full-Stack Engineer</div>
    </footer>
  );
}
